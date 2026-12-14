import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  User,
  Subject,
  Chapter,
  AcademicYear,
  ImplementationAcademicYear,
  SyllabusTopic,
  AIChatSession,
  AIChatMessage
} from '../../types';
import { api } from '../../services/api';
import {
  OFFICIAL_THEORY_SUBJECTS,
  OFFICIAL_CHAPTERS,
  IMPLEMENTATION_YEARS,
  CLASS_TO_IMPL_YEAR,
  IMPL_YEAR_TO_CLASS,
  CLASS_SEMESTERS_MAP
} from '../../data/officialSyllabus';
import collegeLogo from '../../assets/images/college_logo_emblem_1786263185389.jpg';
import {
  Bot,
  Send,
  Plus,
  Sparkles,
  MessageSquare,
  BookOpen,
  HelpCircle,
  AlertCircle,
  RefreshCw,
  GitBranch
} from 'lucide-react';

interface AIStudyAssistantProps {
  student: User;
}

function resolveDefaultClass(academicYear?: AcademicYear): AcademicYear {
  const upper = (academicYear || '').toUpperCase();
  if (upper.startsWith('FY')) return 'FY B.Sc. IT';
  if (upper.startsWith('SY')) return 'SY B.Sc. IT';
  return 'TY B.Sc. IT';
}

function getTopicLabel(topic: SyllabusTopic): string {
  return topic.code ? `${topic.code} ${topic.title}` : topic.title;
}

function isTheorySubject(s: Subject): boolean {
  const cat = (s.category || '').toUpperCase();
  const nameLower = (s.name || '').trim().toLowerCase();
  const codeLower = (s.code || '').trim().toLowerCase();
  return (
    cat !== 'PRACTICAL' &&
    cat !== 'PROJECT' &&
    cat !== 'OJT' &&
    !nameLower.startsWith('practical') &&
    !codeLower.endsWith('_pr') &&
    !codeLower.endsWith('vscp') &&
    !codeLower.endsWith('mjp') &&
    !codeLower.endsWith('itp') &&
    !codeLower.endsWith('fp') &&
    !codeLower.endsWith('ojt')
  );
}

export const AIStudyAssistant: React.FC<AIStudyAssistantProps> = ({ student }) => {
  const initialClass = resolveDefaultClass(student?.academicYear);
  const initialImplYear = CLASS_TO_IMPL_YEAR[initialClass];
  const initialSem = CLASS_SEMESTERS_MAP[initialClass][0].value;

  // 7-Level Official SPPU Syllabus Context Hierarchy:
  // 1. Academic Year -> 2. Class -> 3. Semester -> 4. Subject -> 5. Unit/Chapter -> 6. Topic -> 7. Sub-topic
  const [selectedImplYear, setSelectedImplYear] = useState<ImplementationAcademicYear>(initialImplYear);
  const [selectedClass, setSelectedClass] = useState<AcademicYear>(initialClass);
  const [selectedSemester, setSelectedSemester] = useState<number>(initialSem);

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');

  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [selectedChapterId, setSelectedChapterId] = useState<string>('');

  const [selectedTopicIndex, setSelectedTopicIndex] = useState<string>('');
  const [selectedSubtopic, setSelectedSubtopic] = useState<string>('');

  const [sessions, setSessions] = useState<AIChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<AIChatMessage[]>([]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    loadSessions();
  }, [student]);

  useEffect(() => {
    loadSubjects();
  }, [selectedClass, selectedSemester]);

  useEffect(() => {
    if (selectedSubjectId) {
      loadChapters(selectedSubjectId);
    } else {
      setChapters([]);
      setSelectedChapterId('');
      setSelectedTopicIndex('');
      setSelectedSubtopic('');
    }
  }, [selectedSubjectId]);

  useEffect(() => {
    setSelectedTopicIndex('');
    setSelectedSubtopic('');
  }, [selectedChapterId]);

  useEffect(() => {
    setSelectedSubtopic('');
  }, [selectedTopicIndex]);

  useEffect(() => {
    if (activeSessionId) {
      loadMessages(activeSessionId);
    } else {
      setMessages([]);
    }
  }, [activeSessionId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleImplYearChange = (newYear: ImplementationAcademicYear) => {
    const mappedClass = IMPL_YEAR_TO_CLASS[newYear];
    const firstSem = CLASS_SEMESTERS_MAP[mappedClass][0].value;
    setSelectedImplYear(newYear);
    setSelectedClass(mappedClass);
    setSelectedSemester(firstSem);
  };

  const handleClassChange = (newClass: AcademicYear) => {
    const mappedYear = CLASS_TO_IMPL_YEAR[newClass];
    const firstSem = CLASS_SEMESTERS_MAP[newClass][0].value;
    setSelectedClass(newClass);
    setSelectedImplYear(mappedYear);
    setSelectedSemester(firstSem);
  };

  const loadSubjects = async () => {
    const officialFallback = OFFICIAL_THEORY_SUBJECTS.filter(
      s => s.academicYear === selectedClass && Number(s.semester) === Number(selectedSemester)
    );

    try {
      const data = await api.getSubjects(selectedClass, selectedSemester);
      const theorySubjects = (data || []).filter(isTheorySubject);

      // Enrich API subjects with official metadata (elective labels, courseType, etc.) if missing
      const enriched = theorySubjects.map(apiSub => {
        const match = officialFallback.find(o => o.id === apiSub.id || (o.code === apiSub.code && o.name === apiSub.name));
        return match ? { ...match, ...apiSub, electiveChoiceLabel: apiSub.electiveChoiceLabel || match.electiveChoiceLabel, isElective: apiSub.isElective ?? match.isElective } : apiSub;
      });

      const finalSubjects = enriched.length > 0 ? enriched : officialFallback;

      setSubjects(finalSubjects);
      if (finalSubjects.length > 0) {
        setSelectedSubjectId(prev => (finalSubjects.some(s => s.id === prev) ? prev : finalSubjects[0].id));
      } else {
        setSelectedSubjectId('');
      }
    } catch (err) {
      console.error('Failed to load subjects for AI:', err);
      setSubjects(officialFallback);
      setSelectedSubjectId(officialFallback.length > 0 ? officialFallback[0].id : '');
    }
  };

  const loadChapters = async (subjectId: string) => {
    const officialFallback = OFFICIAL_CHAPTERS.filter(c => c.subjectId === subjectId).sort(
      (a, b) => a.chapterNumber - b.chapterNumber
    );

    try {
      const data = await api.getChapters(subjectId);
      const enriched = (data || [])
        .map(apiChap => {
          const match = officialFallback.find(o => o.id === apiChap.id || o.chapterNumber === apiChap.chapterNumber);
          return match
            ? {
                ...match,
                ...apiChap,
                unitLabel: apiChap.unitLabel || match.unitLabel,
                hours: apiChap.hours || match.hours,
                topics: apiChap.topics && apiChap.topics.length > 0 ? apiChap.topics : match.topics
              }
            : apiChap;
        })
        .sort((a, b) => Number(a.chapterNumber || 0) - Number(b.chapterNumber || 0));

      const finalChapters = enriched.length > 0 ? enriched : officialFallback;
      setChapters(finalChapters);
      setSelectedChapterId(finalChapters.length > 0 ? finalChapters[0].id : '');
      setSelectedTopicIndex('');
      setSelectedSubtopic('');
    } catch (err) {
      console.error('Failed to load chapters for AI:', err);
      setChapters(officialFallback);
      setSelectedChapterId(officialFallback.length > 0 ? officialFallback[0].id : '');
      setSelectedTopicIndex('');
      setSelectedSubtopic('');
    }
  };

  const loadSessions = async () => {
    try {
      const data = await api.getChatSessions(student.id);
      setSessions(data);
      if (data.length > 0) {
        setActiveSessionId(data[0].id);
      }
    } catch (err) {
      console.error('Failed to load AI chat sessions:', err);
    }
  };

  const loadMessages = async (sessionId: string) => {
    try {
      const data = await api.getChatMessages(sessionId);
      setMessages(data);
    } catch (err) {
      console.error('Failed to load chat messages:', err);
    }
  };

  const handleStartNewChat = () => {
    setActiveSessionId(null);
    setMessages([]);
    setInputQuestion('');
    setErrorMsg('');
  };

  const activeSub = subjects.find(s => s.id === selectedSubjectId);
  const activeChap = chapters.find(c => c.id === selectedChapterId);

  const unitTopics: SyllabusTopic[] = useMemo(() => {
    if (!activeChap) return [];
    if (activeChap.topics && activeChap.topics.length > 0) {
      return activeChap.topics;
    }
    return (activeChap.subtopics || []).map(st => ({ title: st, subtopics: [] }));
  }, [activeChap]);

  const activeTopic: SyllabusTopic | undefined = useMemo(() => {
    if (selectedTopicIndex === '') return undefined;
    const idx = Number(selectedTopicIndex);
    return Number.isNaN(idx) ? undefined : unitTopics[idx];
  }, [selectedTopicIndex, unitTopics]);

  const activeSubtopics: string[] = useMemo(() => {
    if (!activeTopic) return [];
    return activeTopic.subtopics || [];
  }, [activeTopic]);

  const semesterOptions = CLASS_SEMESTERS_MAP[selectedClass] || [];

  const handleSend = async (questionToSend?: string) => {
    const q = questionToSend || inputQuestion;
    if (!q.trim()) return;

    setErrorMsg('');
    setInputQuestion('');
    setIsTyping(true);

    const chapLabel = activeChap
      ? `${activeChap.unitLabel || `Unit ${activeChap.chapterNumber}`}: ${activeChap.title}${activeChap.hours ? ` (${activeChap.hours})` : ''}`
      : undefined;
    const topicLabel = activeTopic ? getTopicLabel(activeTopic) : undefined;

    const ctxParts = [
      activeSub ? `${activeSub.code} — ${activeSub.name}` : undefined,
      chapLabel,
      topicLabel,
      selectedSubtopic || undefined
    ].filter(Boolean);
    const subContextStr = ctxParts.length > 0 ? ctxParts.join(' → ') : undefined;

    const tempUserMsg: AIChatMessage = {
      id: `temp-${Date.now()}`,
      sessionId: activeSessionId || 'new',
      sender: 'STUDENT',
      text: q,
      subjectContext: subContextStr,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, tempUserMsg]);

    try {
      const res = await api.sendChatMessage({
        studentId: student.id,
        sessionId: activeSessionId || undefined,
        question: q,
        implementationYear: selectedImplYear,
        academicYear: selectedClass,
        semester: selectedSemester,
        subjectId: activeSub?.id,
        subjectCode: activeSub?.code,
        subjectName: activeSub?.name,
        chapterId: activeChap?.id,
        chapterTitle: chapLabel,
        topicName: topicLabel,
        subtopicName: selectedSubtopic || undefined
      });

      if (!activeSessionId) {
        setActiveSessionId(res.sessionId);
        await loadSessions();
      }

      setMessages(prev => [...prev.filter(m => !m.id.startsWith('temp-')), tempUserMsg, res.reply]);
      setIsTyping(false);
    } catch (err: any) {
      setIsTyping(false);
      const raw = err?.message || (typeof err === 'string' ? err : '');
      let cleanMsg = 'AI service is temporarily unavailable. Please try again shortly.';
      if (
        raw &&
        !raw.trim().startsWith('{') &&
        !/503|UNAVAILABLE|high demand|overloaded|request failed/i.test(raw)
      ) {
        cleanMsg = raw;
      }
      setErrorMsg(cleanMsg);
    }
  };

  // Context-aware suggested prompts matching the selected SPPU syllabus subject & unit
  const promptPills = useMemo(() => {
    if (activeSub && activeChap) {
      const topicTarget = selectedSubtopic
        ? selectedSubtopic
        : activeTopic
        ? getTopicLabel(activeTopic)
        : activeChap.title;
      return [
        `Explain "${topicTarget}" from ${activeSub.code} (${activeSub.name}) with examples for SPPU exams`,
        `Give key definitions and short notes for ${activeChap.unitLabel || `Unit ${activeChap.chapterNumber}`}: ${activeChap.title}`,
        `What are the most important 5-mark and 10-mark SPPU exam questions on ${activeChap.title}?`,
        `Summarize all syllabus points covered under ${activeSub.code} ${activeChap.unitLabel || `Unit ${activeChap.chapterNumber}`}`
      ];
    }
    if (activeSub) {
      return [
        `Give an overview of the official SPPU syllabus for ${activeSub.code} — ${activeSub.name}`,
        `What are the course outcomes and key exam focus areas for ${activeSub.code}?`
      ];
    }
    return [
      'Summarize the official SPPU B.Sc. IT syllabus structure for Semester V & VI',
      'Explain DBMS Normalization (1NF, 2NF, 3NF, BCNF) with examples'
    ];
  }, [activeSub, activeChap, activeTopic, selectedSubtopic]);

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col md:flex-row gap-4">
      {/* Left Sidebar: 7-Level Official Syllabus Hierarchy & Conversations History */}
      <div className="w-full md:w-80 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shrink-0 overflow-y-auto">
        <div className="space-y-4">
          <button
            onClick={handleStartNewChat}
            className="w-full py-2.5 px-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-500/20"
          >
            <Plus className="w-4 h-4" /> New AI Study Session
          </button>

          {/* 7-Level Academic Hierarchy Selectors */}
          <div className="space-y-2.5 p-3 bg-slate-950 border border-slate-800/80 rounded-xl">
            <div className="flex items-center justify-between gap-1.5 text-xs font-bold text-cyan-400">
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Syllabus Context</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">SPPU Official</span>
            </div>

            {/* 1. Academic Year */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                1. Academic Year
              </label>
              <select
                value={selectedImplYear}
                onChange={e => handleImplYearChange(e.target.value as ImplementationAcademicYear)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                {IMPLEMENTATION_YEARS.map(item => (
                  <option key={item.year} value={item.year} className="bg-slate-900 text-white">
                    {item.year} ({item.classLevel})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Class */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                2. Class
              </label>
              <select
                value={selectedClass}
                onChange={e => handleClassChange(e.target.value as AcademicYear)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                {(['FY B.Sc. IT', 'SY B.Sc. IT', 'TY B.Sc. IT'] as AcademicYear[]).map(cls => (
                  <option key={cls} value={cls} className="bg-slate-900 text-white">
                    {cls}
                    {student?.academicYear === cls ? ' (Your Class)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Semester */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                3. Semester
              </label>
              <select
                value={selectedSemester}
                onChange={e => setSelectedSemester(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                {semesterOptions.map(sem => (
                  <option key={sem.value} value={sem.value} className="bg-slate-900 text-white">
                    {sem.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Subject */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                4. Subject (Theory)
              </label>
              <select
                value={selectedSubjectId}
                onChange={e => setSelectedSubjectId(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 truncate cursor-pointer"
              >
                {subjects.length === 0 ? (
                  <option value="" disabled className="bg-slate-900 text-slate-400">
                    No theory subjects for Semester {selectedSemester}
                  </option>
                ) : (
                  subjects.map(s => (
                    <option key={s.id} value={s.id} className="bg-slate-900 text-white py-1">
                      {s.code} — {s.name}
                      {s.isElective && s.electiveChoiceLabel ? ` [OR Choice]` : ''}
                    </option>
                  ))
                )}
              </select>
              {activeSub?.isElective && activeSub.electiveChoiceLabel && (
                <div className="mt-1.5 px-2 py-1 rounded-md bg-cyan-950/50 border border-cyan-500/20 text-[10px] text-cyan-300 flex items-start gap-1.5 leading-snug">
                  <GitBranch className="w-3 h-3 shrink-0 mt-0.5 text-cyan-400" />
                  <span>{activeSub.electiveChoiceLabel}</span>
                </div>
              )}
            </div>

            {/* 5. Unit / Chapter */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                5. Unit / Chapter
              </label>
              {chapters.length > 0 ? (
                <select
                  value={selectedChapterId}
                  onChange={e => setSelectedChapterId(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 truncate cursor-pointer"
                >
                  <option value="" className="bg-slate-900 text-white">
                    All Units / General Subject Scope
                  </option>
                  {chapters.map(c => (
                    <option key={c.id} value={c.id} className="bg-slate-900 text-white">
                      {c.unitLabel || `Unit ${c.chapterNumber}`}: {c.title}
                      {c.hours ? ` (${c.hours})` : ''}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="px-2.5 py-1.5 bg-slate-900/60 border border-slate-800 rounded-lg text-[11px] text-slate-400">
                  No separate theory units in official SPPU PDF (Assignment-based course)
                </div>
              )}
            </div>

            {/* 6. Topic */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                6. Topic
              </label>
              <select
                value={selectedTopicIndex}
                onChange={e => setSelectedTopicIndex(e.target.value)}
                disabled={!activeChap || unitTopics.length === 0}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 truncate cursor-pointer disabled:opacity-50"
              >
                <option value="" className="bg-slate-900 text-white">
                  {activeChap ? 'All Topics in Selected Unit' : 'Select a Unit first'}
                </option>
                {unitTopics.map((tp, idx) => (
                  <option key={idx} value={String(idx)} className="bg-slate-900 text-white">
                    {getTopicLabel(tp)}
                  </option>
                ))}
              </select>
            </div>

            {/* 7. Sub-topic */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                7. Sub-topic
              </label>
              <select
                value={selectedSubtopic}
                onChange={e => setSelectedSubtopic(e.target.value)}
                disabled={!activeTopic || activeSubtopics.length === 0}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 truncate cursor-pointer disabled:opacity-50"
              >
                <option value="" className="bg-slate-900 text-white">
                  {!activeTopic
                    ? 'All Sub-topics (Select a Topic)'
                    : activeSubtopics.length === 0
                    ? 'No nested sub-topics for this topic'
                    : 'All Sub-topics in Selected Topic'}
                </option>
                {activeSubtopics.map((subTp, idx) => (
                  <option key={idx} value={subTp} className="bg-slate-900 text-white">
                    {subTp}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Previous Conversations List */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Recent Conversations
            </label>
            <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
              {sessions.length === 0 ? (
                <div className="text-xs text-slate-500 py-2">No past sessions yet.</div>
              ) : (
                sessions.map((s, idx) => (
                  <button
                    key={`ai-sess-${s.id || idx}-${idx}`}
                    onClick={() => setActiveSessionId(s.id)}
                    className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center gap-2 transition-all cursor-pointer ${
                      activeSessionId === s.id
                        ? 'bg-slate-800 text-white font-semibold border border-slate-700'
                        : 'text-slate-400 hover:bg-slate-950 hover:text-slate-200'
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
                    <span className="truncate">{s.title}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="pt-3 mt-3 border-t border-slate-800 text-[11px] text-slate-500 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="truncate">Official SPPU NEP Curriculum Context</span>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between overflow-hidden">
        {/* Chat Header */}
        <div className="px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={collegeLogo}
              alt="JES College Official Emblem Logo"
              className="w-10 h-10 rounded-xl object-cover border border-slate-700 shadow-md shadow-cyan-500/20 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 flex-wrap">
                J.E.S. B.Sc. IT AI Study Assistant
                <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[10px] font-mono rounded-full">
                  {selectedImplYear} • {selectedClass} • Sem {selectedSemester}
                </span>
              </h3>
              <p className="text-xs text-slate-400 truncate">
                {activeSub ? (
                  <span>
                    Focusing on <strong className="text-slate-200">{activeSub.code} — {activeSub.name}</strong>
                    {activeChap ? ` → ${activeChap.unitLabel || `Unit ${activeChap.chapterNumber}`}: ${activeChap.title}` : ''}
                    {activeTopic ? ` → ${getTopicLabel(activeTopic)}` : ''}
                    {selectedSubtopic ? ` → ${selectedSubtopic}` : ''}
                  </span>
                ) : (
                  'Official Academic Curriculum Assistant • SPPU Syllabus Grounded'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Chat Messages Feed */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto space-y-4">
              <div className="relative">
                <img
                  src={collegeLogo}
                  alt="JES College Official Emblem Logo"
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-500/40 shadow-xl shadow-cyan-500/20 mx-auto"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-cyan-600 text-white flex items-center justify-center text-xs shadow-md">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              </div>
              <h4 className="text-base font-bold text-white">How can I help you study today?</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                J.E.S. Shankarrao Butte Patil B.Sc. IT Study Assistant is aligned with the official SPPU curriculum for FY ({IMPLEMENTATION_YEARS[0].year}), SY ({IMPLEMENTATION_YEARS[1].year}), and TY ({IMPLEMENTATION_YEARS[2].year}). Select your syllabus unit, topic, or sub-topic on the left to ask focused questions!
              </p>

              {/* Context-aware Suggested Question Chips */}
              <div className="w-full space-y-2 pt-2 text-left">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  Suggested Questions for {activeSub ? activeSub.code : 'Your Syllabus'}:
                </span>
                {promptPills.map((pill, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(pill)}
                    className="w-full p-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs text-slate-300 hover:text-white transition-all text-left flex items-center gap-2 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{pill}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg, mIdx) => (
              <div
                key={`msg-${msg.id || mIdx}-${mIdx}`}
                className={`flex gap-3 ${msg.sender === 'STUDENT' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'AI' && (
                  <div className="w-8 h-8 rounded-xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-2xl p-4 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'STUDENT'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none shadow-sm'
                  }`}
                >
                  {msg.subjectContext && msg.sender === 'AI' && (
                    <div className="text-[10px] font-bold text-cyan-400 mb-1">
                      Context: {msg.subjectContext}
                    </div>
                  )}
                  <div className="whitespace-pre-wrap font-sans">{msg.text}</div>
                  <div
                    className={`text-[9px] mt-2 font-mono ${
                      msg.sender === 'STUDENT' ? 'text-blue-200 text-right' : 'text-slate-500'
                    }`}
                  >
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                {msg.sender === 'STUDENT' && (
                  <div className="w-8 h-8 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-300 shrink-0 mt-1 font-bold text-xs">
                    {student.name.charAt(0)}
                  </div>
                )}
              </div>
            ))
          )}

          {isTyping && (
            <div className="flex gap-3 justify-start items-center text-xs text-slate-400">
              <div className="w-8 h-8 rounded-xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
                <Bot className="w-4 h-4 animate-bounce" />
              </div>
              <div className="px-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-slate-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>Analyzing syllabus context & generating explanation...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {errorMsg && (
          <div className="mx-6 p-3 bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs rounded-xl flex items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="font-medium">{errorMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                const questionToRetry = [...messages].reverse().find(m => m.sender === 'STUDENT')?.text || inputQuestion;
                setErrorMsg('');
                if (questionToRetry) {
                  handleSend(questionToRetry);
                }
              }}
              className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 rounded-lg text-[11px] font-semibold transition-colors flex items-center gap-1 cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Input Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuestion}
              onChange={e => setInputQuestion(e.target.value)}
              placeholder={
                activeSub
                  ? `Ask a question about ${activeSub.code} (${activeSub.name})...`
                  : 'Ask a question about your studies...'
              }
              className="flex-1 bg-slate-900 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl px-4 py-3 placeholder-slate-500 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={isTyping || !inputQuestion.trim()}
              className="p-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl transition-all cursor-pointer disabled:opacity-50 shadow-md shadow-cyan-500/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
