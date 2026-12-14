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

function cleanConfigValue(val?: string | null): string {
  const trimmed = (val || '').trim();
  if (!trimmed || /^(YOUR_|MY_|REPLACE_)/i.test(trimmed)) return '';
  return trimmed;
}

const projectId =
  cleanConfigValue(process.env.FIREBASE_PROJECT_ID) ||
  cleanConfigValue(firebaseConfig.projectId) ||
  'generated-bonsai-6f6jr';

const storageBucket =
  cleanConfigValue(process.env.FIREBASE_STORAGE_BUCKET) ||
  cleanConfigValue(firebaseConfig.storageBucket) ||
  `${projectId}.firebasestorage.app`;

const apiKey =
  cleanConfigValue(process.env.FIREBASE_API_KEY) ||
  cleanConfigValue(firebaseConfig.apiKey);

const STORAGE_BASE_DIR = path.resolve(process.cwd(), 'storage');
const SYLLABUS_BASE_DIR = path.resolve(STORAGE_BASE_DIR, 'syllabus');

function isPathInsideBase(targetPath: string, baseDir: string): boolean {
  const resolved = path.resolve(targetPath);
  return resolved === baseDir || resolved.startsWith(baseDir + path.sep);
}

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
  const safeLevel: 'FY' | 'SY' | 'TY' = level === 'FY' ? 'FY' : level === 'SY' ? 'SY' : 'TY';
  const safeSession = (academicYearSession || '2025-2026').replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeFileName = path.basename(fileName).replace(/[^a-zA-Z0-9._()\-\s]/g, '_');
  const structuredStoragePath = `syllabus/${safeLevel}/${safeSession}/${safeFileName}`;

  // 1. Save local physical file in storage/syllabus directory with strict confinement
  const localTargetDir = path.resolve(SYLLABUS_BASE_DIR, safeLevel, safeSession);
  if (!isPathInsideBase(localTargetDir, SYLLABUS_BASE_DIR)) {
    throw new Error('Invalid storage target directory.');
  }
  fs.mkdirSync(localTargetDir, { recursive: true });
  const localFilePath = path.resolve(localTargetDir, safeFileName);
  if (!isPathInsideBase(localFilePath, localTargetDir)) {
    throw new Error('Invalid syllabus filename.');
  }
  fs.writeFileSync(localFilePath, fileBuffer);

  const fileSizeBytes = fileBuffer.length;
  const fileSizeStr = fileSizeBytes > 1024 * 1024
    ? `${(fileSizeBytes / (1024 * 1024)).toFixed(2)} MB`
    : `${(fileSizeBytes / 1024).toFixed(1)} KB`;

  let pdfUrl = `/api/syllabus/file/${safeLevel}/${safeSession}/${encodeURIComponent(safeFileName)}`;
  let isFirebaseRemote = false;

  // 2. Attempt direct upload to Firebase Storage REST API when configured
  try {
    if (storageBucket && apiKey) {
      const uploadEndpoint = `https://firebasestorage.googleapis.com/v0/b/${storageBucket}/o?uploadType=media&name=${encodeURIComponent(structuredStoragePath)}&key=${encodeURIComponent(apiKey)}`;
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
        console.warn(`[Firebase Storage] REST upload returned status ${fbRes.status}. Using local storage stream.`);
      }
    }
  } catch (err) {
    console.warn('[Firebase Storage] REST upload error, proceeding with verified local storage');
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
 * Resolves local filesystem path for a syllabus PDF strictly inside storage/syllabus
 */
export function resolveLocalPdfPath(storagePath: string, levelHint?: string): string | null {
  if (storagePath) {
    // Check path relative to storage/ and storage/syllabus/ with strict confinement
    const candidate1 = path.resolve(STORAGE_BASE_DIR, storagePath);
    if (isPathInsideBase(candidate1, SYLLABUS_BASE_DIR) && fs.existsSync(candidate1) && fs.statSync(candidate1).isFile()) {
      return candidate1;
    }

    const candidate2 = path.resolve(process.cwd(), storagePath);
    if (isPathInsideBase(candidate2, SYLLABUS_BASE_DIR) && fs.existsSync(candidate2) && fs.statSync(candidate2).isFile()) {
      return candidate2;
    }

    // Search by basename strictly inside storage/syllabus
    const baseName = path.basename(storagePath);
    if (baseName && fs.existsSync(SYLLABUS_BASE_DIR)) {
      const findFile = (dir: string): string | null => {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
          const full = path.resolve(dir, entry.name);
          if (!isPathInsideBase(full, SYLLABUS_BASE_DIR)) continue;
          if (entry.isDirectory()) {
            const res = findFile(full);
            if (res) return res;
          } else if (entry.name === baseName) {
            return full;
          }
        }
        return null;
      };
      const found = findFile(SYLLABUS_BASE_DIR);
      if (found) return found;
    }
  }

  // Fallback search by academic level (TY, SY, FY) strictly inside storage/syllabus
  const normalizedLevel = (levelHint || (storagePath ? (storagePath.includes('TY') ? 'TY' : storagePath.includes('SY') ? 'SY' : storagePath.includes('FY') ? 'FY' : '') : '')).toUpperCase();
  const targetLevel = normalizedLevel.startsWith('TY') ? 'TY' : normalizedLevel.startsWith('SY') ? 'SY' : normalizedLevel.startsWith('FY') ? 'FY' : null;

  if (targetLevel) {
    const levelDir = path.resolve(SYLLABUS_BASE_DIR, targetLevel);
    if (isPathInsideBase(levelDir, SYLLABUS_BASE_DIR) && fs.existsSync(levelDir)) {
      const findAnyPdf = (dir: string): string | null => {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
          const full = path.resolve(dir, entry.name);
          if (!isPathInsideBase(full, SYLLABUS_BASE_DIR)) continue;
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
