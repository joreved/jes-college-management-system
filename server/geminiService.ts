import { GoogleGenAI } from '@google/genai';
import { db } from './db';
import { AcademicYear } from '../src/types';

let genAIClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not configured.');
    }
    genAIClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return genAIClient;
}

export interface AskAIRequest {
  studentId: string;
  studentName: string;
  implementationYear?: string;
  academicYear: AcademicYear;
  semester?: number;
  subjectCode?: string;
  subjectName?: string;
  chapterTitle?: string;
  topicName?: string;
  subtopicName?: string;
  syllabusScopeTopics?: string[];
  question: string;
  history?: { role: 'user' | 'model'; parts: { text: string }[] }[];
}

export function isUnavailableError(err: any): boolean {
  if (!err) return false;
  const status = err.status || err.statusCode || err.code;
  if (status === 503) return true;
  const msg = typeof err === 'string' ? err : err.message || JSON.stringify(err);
  return /503|UNAVAILABLE|high demand|temporarily unavailable|overloaded/i.test(msg);
}

export function sanitizeErrorMessage(error: any): string {
  if (isUnavailableError(error)) {
    return 'AI service is temporarily unavailable. Please try again shortly.';
  }
  const rawMsg = error?.message || (typeof error === 'string' ? error : '');
  if (rawMsg.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(rawMsg);
      if (
        parsed?.error?.code === 503 ||
        parsed?.error?.status === 'UNAVAILABLE' ||
        /high demand|temporarily unavailable/i.test(parsed?.error?.message || '')
      ) {
        return 'AI service is temporarily unavailable. Please try again shortly.';
      }
      if (parsed?.error?.message) {
        return parsed.error.message;
      }
    } catch {
      // not JSON
    }
  }
  if (/503|UNAVAILABLE|high demand|overloaded/i.test(rawMsg)) {
    return 'AI service is temporarily unavailable. Please try again shortly.';
  }
  return rawMsg || 'AI Assistant encountered an error. Please try again shortly.';
}

export async function askBscItAI(req: AskAIRequest): Promise<string> {
  const settings = await db.getCollegeSettings();

  if (!settings.geminiEnabled) {
    throw new Error('AI Study Assistant is currently disabled by the college admin.');
  }

  const client = getGeminiClient();
  const configuredModel = settings.geminiModel || 'gemini-3.6-flash';

  // Build structured 7-level SPPU academic context
  const contextLines: string[] = [
    `COLLEGE & OFFICIAL SPPU SYLLABUS CONTEXT:`,
    `- College: ${settings.collegeName}`,
    `- Program: ${settings.courseName} (Savitribai Phule Pune University - NEP CBCS)`,
    `- Student Name: ${req.studentName} (${req.studentId})`
  ];

  if (req.implementationYear) {
    contextLines.push(`- Implementation Academic Year: ${req.implementationYear}`);
  }
  contextLines.push(`- Class: ${req.academicYear}`);

  if (req.semester) {
    contextLines.push(`- Semester: Semester ${req.semester}`);
  }
  if (req.subjectCode || req.subjectName) {
    contextLines.push(`- Official Subject: ${req.subjectCode ? req.subjectCode + ' — ' : ''}${req.subjectName || ''}`);
  }
  if (req.chapterTitle) {
    contextLines.push(`- Official Unit / Chapter: ${req.chapterTitle}`);
  }
  if (req.topicName) {
    contextLines.push(`- Official Topic: ${req.topicName}`);
  }
  if (req.subtopicName) {
    contextLines.push(`- Official Sub-topic: ${req.subtopicName}`);
  }
  if (req.syllabusScopeTopics && req.syllabusScopeTopics.length > 0) {
    contextLines.push(`- Official Syllabus Topics in Selected Unit:\n  * ${req.syllabusScopeTopics.join('\n  * ')}`);
  }

  const academicContext = `
${contextLines.join('\n')}

SYSTEM GUIDELINES FOR THE ASSISTANT:
${settings.systemInstruction}

NOTE: Ground your answer strictly in the selected official SPPU syllabus hierarchy above (Academic Year -> Class -> Semester -> Subject -> Unit/Chapter -> Topic -> Sub-topic). Provide clear educational explanations, examples, and exam-ready clarity without inventing non-syllabus topics for this unit. Do not falsely claim that extended textbook notes are verbatim printed inside the SPPU syllabus PDF.
`;

  const fullPrompt = `${academicContext}\n\nSTUDENT QUESTION:\n"${req.question}"\n\nPlease provide a clear, accurate, and student-friendly explanation with code or diagrammatic examples where appropriate.`;

  // Candidate models: Primary model, followed by fallback flash models if high demand (503) occurs
  const candidateModels = [
    configuredModel,
    'gemini-3.8-flash',
    'gemini-3.1-flash-lite'
  ].filter((m, idx, arr) => arr.indexOf(m) === idx);

  let lastError: any = null;

  for (const modelName of candidateModels) {
    // Retry up to 2 attempts per candidate with backoff on 503 / temporary demand spikes
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await client.models.generateContent({
          model: modelName,
          contents: fullPrompt,
          config: {
            temperature: 0.7,
            topP: 0.95,
          }
        });

        const replyText = response.text;
        if (!replyText) {
          return "I apologize, but I couldn't generate a response for that query. Please try rephrasing your question.";
        }

        return replyText;
      } catch (error: any) {
        lastError = error;
        const unavailable = isUnavailableError(error);
        console.warn(`Gemini API call (model: ${modelName}, attempt: ${attempt}) failed:`, unavailable ? '503 UNAVAILABLE' : error.message);

        if (unavailable) {
          // Pause briefly (1s) before retrying or switching models
          await new Promise(res => setTimeout(res, 1000));
          continue;
        } else {
          // Non-demand error, don't retry same model
          break;
        }
      }
    }
  }

  console.error('All Gemini API attempts and fallbacks exhausted. Final error:', lastError);
  throw new Error(sanitizeErrorMessage(lastError));
}
