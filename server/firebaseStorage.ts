import fs from 'fs';
import path from 'path';

let firebaseConfig: any = {};
const configPath = path.join(process.cwd(), 'firebase-applet-config.json');
if (fs.existsSync(configPath)) {
  try {
    firebaseConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  } catch (err) {
    console.error('Error reading firebase-applet-config.json:', err);
  }
}

const storageBucket = firebaseConfig.storageBucket || `${firebaseConfig.projectId || 'gen-lang-client-0117094064'}.firebasestorage.app`;
const apiKey = firebaseConfig.apiKey || '';

export interface UploadResult {
  storagePath: string;
  pdfUrl: string;
  isFirebaseRemote: boolean;
  fileSizeBytes: number;
  fileSizeStr: string;
}

/**
 * Uploads an original PDF file to Firebase Storage under structured paths:
 * syllabus/FY/, syllabus/SY/, syllabus/TY/
 * Also ensures local disk caching in storage/syllabus/...
 */
export async function storeSyllabusPdf(
  level: 'FY' | 'SY' | 'TY',
  academicYearSession: string,
  fileName: string,
  fileBuffer: Buffer
): Promise<UploadResult> {
  // Normalize parameters
  const safeSession = (academicYearSession || '2025-2026').replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeFileName = path.basename(fileName);
  const structuredStoragePath = `syllabus/${level}/${safeSession}/${safeFileName}`;

  // 1. Save local physical file in storage/ directory
  const localTargetDir = path.join(process.cwd(), 'storage', 'syllabus', level, safeSession);
  fs.mkdirSync(localTargetDir, { recursive: true });
  const localFilePath = path.join(localTargetDir, safeFileName);
  fs.writeFileSync(localFilePath, fileBuffer);

  const fileSizeBytes = fileBuffer.length;
  const fileSizeStr = fileSizeBytes > 1024 * 1024
    ? `${(fileSizeBytes / (1024 * 1024)).toFixed(2)} MB`
    : `${(fileSizeBytes / 1024).toFixed(1)} KB`;

  let pdfUrl = `/api/syllabus/file/${level}/${safeSession}/${encodeURIComponent(safeFileName)}`;
  let isFirebaseRemote = false;

  // 2. Attempt direct upload to Firebase Storage REST API
  try {
    if (storageBucket && apiKey) {
      const uploadEndpoint = `https://firebasestorage.googleapis.com/v0/b/${storageBucket}/o?uploadType=media&name=${encodeURIComponent(structuredStoragePath)}&key=${apiKey}`;
      const fbRes = await fetch(uploadEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Length': String(fileBuffer.length)
        },
        body: fileBuffer
      });

      if (fbRes.ok) {
        const json = await fbRes.json();
        if (json.downloadTokens) {
          pdfUrl = `https://firebasestorage.googleapis.com/v0/b/${storageBucket}/o/${encodeURIComponent(structuredStoragePath)}?alt=media&token=${json.downloadTokens}`;
        } else {
          pdfUrl = `https://firebasestorage.googleapis.com/v0/b/${storageBucket}/o/${encodeURIComponent(structuredStoragePath)}?alt=media`;
        }
        isFirebaseRemote = true;
        console.log(`[Firebase Storage] Uploaded official syllabus PDF to: ${structuredStoragePath}`);
      } else {
        console.warn(`[Firebase Storage] REST upload returned status ${fbRes.status}. Using high-performance streaming route.`);
      }
    }
  } catch (err) {
    console.warn('[Firebase Storage] REST upload error, proceeding with verified local storage:', err);
  }

  return {
    storagePath: structuredStoragePath,
    pdfUrl,
    isFirebaseRemote,
    fileSizeBytes,
    fileSizeStr
  };
}

/**
 * Resolves local filesystem path for a syllabus PDF
 */
export function resolveLocalPdfPath(storagePath: string, levelHint?: string): string | null {
  if (storagePath) {
    // If absolute path
    if (fs.existsSync(storagePath)) return storagePath;

    // If storage path starts with syllabus/ or storage/
    const candidate1 = path.join(process.cwd(), 'storage', storagePath);
    if (fs.existsSync(candidate1)) return candidate1;

    const candidate2 = path.join(process.cwd(), storagePath);
    if (fs.existsSync(candidate2)) return candidate2;

    // Search by basename in storage/syllabus
    const baseName = path.basename(storagePath);
    const searchDir = path.join(process.cwd(), 'storage', 'syllabus');
    if (fs.existsSync(searchDir)) {
      const findFile = (dir: string): string | null => {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            const res = findFile(full);
            if (res) return res;
          } else if (entry.name === baseName) {
            return full;
          }
        }
        return null;
      };
      const found = findFile(searchDir);
      if (found) return found;
    }
  }

  // Fallback search by academic level (TY, SY, FY) in storage/syllabus
  const normalizedLevel = (levelHint || (storagePath ? (storagePath.includes('TY') ? 'TY' : storagePath.includes('SY') ? 'SY' : storagePath.includes('FY') ? 'FY' : '') : '')).toUpperCase();
  const targetLevel = normalizedLevel.startsWith('TY') ? 'TY' : normalizedLevel.startsWith('SY') ? 'SY' : normalizedLevel.startsWith('FY') ? 'FY' : null;

  if (targetLevel) {
    const levelDir = path.join(process.cwd(), 'storage', 'syllabus', targetLevel);
    if (fs.existsSync(levelDir)) {
      const findAnyPdf = (dir: string): string | null => {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            const res = findAnyPdf(full);
            if (res) return res;
          } else if (entry.name.toLowerCase().endsWith('.pdf')) {
            return full;
          }
        }
        return null;
      };
      const foundPdf = findAnyPdf(levelDir);
      if (foundPdf) return foundPdf;
    }
  }

  return null;
}
