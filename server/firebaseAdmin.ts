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

let databaseId = cleanConfigValue(process.env.FIRESTORE_DATABASE_ID);
if (!databaseId || databaseId === 'default') {
  const cfgDb = cleanConfigValue(firebaseConfig.firestoreDatabaseId);
  if (cfgDb && cfgDb !== 'default') {
    databaseId = cfgDb;
  }
}
if (!databaseId || databaseId === 'default') {
  databaseId = 'ai-studio-1440ec08-7f2c-47e6-9a66-3767b4b91f7d';
}

const projectId =
  cleanConfigValue(process.env.FIREBASE_PROJECT_ID) ||
  cleanConfigValue(firebaseConfig.projectId) ||
  'generated-bonsai-6f6jr';

const apiKey =
  cleanConfigValue(process.env.FIREBASE_API_KEY) ||
  cleanConfigValue(firebaseConfig.apiKey);

const baseUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${databaseId}/documents`;
const runQueryUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${databaseId}/documents:runQuery`;
const keyQuery = apiKey ? `?key=${encodeURIComponent(apiKey)}` : '';

function parseValue(v: any): any {
  if (!v) return null;
  if (v.stringValue !== undefined) return v.stringValue;
  if (v.integerValue !== undefined) return Number(v.integerValue);
  if (v.doubleValue !== undefined) return Number(v.doubleValue);
  if (v.booleanValue !== undefined) return v.booleanValue;
  if (v.nullValue !== undefined) return null;
  if (v.mapValue !== undefined) {
    const fields = v.mapValue.fields || {};
    const obj: any = {};
    for (const k in fields) obj[k] = parseValue(fields[k]);
    return obj;
  }
  if (v.arrayValue !== undefined) {
    const values = v.arrayValue.values || [];
    return values.map((item: any) => parseValue(item));
  }
  return null;
}

function parseFields(fields: any): any {
  if (!fields) return {};
  const obj: any = {};
  for (const k in fields) {
    obj[k] = parseValue(fields[k]);
  }
  return obj;
}

function encodeValue(v: any): any {
  if (typeof v === 'string') return { stringValue: v };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') {
    if (Number.isInteger(v)) return { integerValue: String(v) };
    return { doubleValue: v };
  }
  if (v === null || v === undefined) return { nullValue: null };
  if (Array.isArray(v)) {
    return { arrayValue: { values: v.map(encodeValue) } };
  }
  if (typeof v === 'object') {
    const fields: any = {};
    for (const k in v) {
      if (v[k] !== undefined) fields[k] = encodeValue(v[k]);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(v) };
}

function encodeFields(obj: any): any {
  const fields: any = {};
  for (const k in obj) {
    if (obj[k] !== undefined) fields[k] = encodeValue(obj[k]);
  }
  return fields;
}

// Local JSON store fallback
const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'cms_store.json');

function readLocalStore(): Record<string, any[]> {
  try {
    if (fs.existsSync(STORE_PATH)) {
      return JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
    }
  } catch (e) {
    console.error('Error reading local store:', e);
  }
  return {};
}

function writeLocalStore(store: Record<string, any>) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpPath = `${STORE_PATH}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tmpPath, STORE_PATH);
  } catch (e) {
    console.error('Error writing local store:', e);
  }
}

// REST-backed server-side Firestore operations with local fallback
export const firestore = {
  collection(collectionName: string) {
    return {
      async get() {
        try {
          const res = await fetch(`${runQueryUrl}${keyQuery}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              structuredQuery: {
                from: [{ collectionId: collectionName }]
              }
            })
          });
          if (res.ok) {
            const json = await res.json();
            const docsList = (Array.isArray(json) ? json : [])
              .filter((item: any) => item.document && item.document.fields)
              .map((item: any) => {
                const d = item.document;
                const id = d.name.split('/').pop();
                return {
                  id,
                  exists: true,
                  data: () => parseFields(d.fields)
                };
              });

            return {
              size: docsList.length,
              empty: docsList.length === 0,
              docs: docsList,
              forEach(callback: (doc: { id: string; exists: boolean; data: () => any }) => void) {
                docsList.forEach(callback);
              }
            };
          } else {
            const errText = await res.text().catch(() => '');
            console.warn(`[Firestore REST] Query ${collectionName} returned HTTP ${res.status}: ${errText}`);
          }
        } catch (err) {
          console.warn(`[Firestore REST] Query ${collectionName} network error, using local fallback:`, err);
        }

        // Local store fallback (only on network/HTTP failure)
        const store = readLocalStore();
        const items = Array.isArray(store[collectionName]) ? store[collectionName] : [];
        const docsList = items.map(item => ({
          id: String(item.id || item.studentId || item.teacherCode || ''),
          exists: true,
          data: () => ({ ...item })
        }));

        return {
          size: docsList.length,
          empty: docsList.length === 0,
          docs: docsList,
          forEach(callback: (doc: { id: string; exists: boolean; data: () => any }) => void) {
            docsList.forEach(callback);
          }
        };
      },
      doc(documentId: string) {
        const encodedId = encodeURIComponent(documentId);
        return {
          async get() {
            try {
              const res = await fetch(`${baseUrl}/${collectionName}/${encodedId}${keyQuery}`);
              if (res.ok) {
                const json = await res.json();
                return {
                  id: documentId,
                  exists: true,
                  data: () => parseFields(json.fields)
                };
              }
              if (res.status === 404) {
                return { id: documentId, exists: false, data: () => null };
              }
              console.warn(`[Firestore REST] GET ${collectionName}/${documentId} returned HTTP ${res.status}`);
            } catch (err) {
              console.warn(`[Firestore REST] GET ${collectionName}/${documentId} network error, using local fallback:`, err);
            }

            // Local fallback (only on non-404 HTTP/network failure)
            const store = readLocalStore();
            if (collectionName === 'settings' && documentId === 'college_settings') {
              if (store.collegeSettings) {
                return { id: documentId, exists: true, data: () => ({ ...store.collegeSettings }) };
              }
            }
            const items = Array.isArray(store[collectionName]) ? store[collectionName] : [];
            const found = items.find(
              i =>
                String(i.id) === documentId ||
                String(i.studentId) === documentId ||
                String(i.teacherCode) === documentId
            );
            if (found) {
              return { id: documentId, exists: true, data: () => ({ ...found }) };
            }
            return { id: documentId, exists: false, data: () => null };
          },
          async set(data: any, options?: { merge?: boolean }) {
            // Update local store immediately (skip bulky static syllabus collections kept in Firestore/src/data)
            if (collectionName !== 'subjects' && collectionName !== 'chapters') {
              const store = readLocalStore();
              if (collectionName === 'settings' && documentId === 'college_settings') {
                store.collegeSettings = { ...(options?.merge ? store.collegeSettings : {}), ...data };
              } else {
                if (!Array.isArray(store[collectionName])) {
                  store[collectionName] = [];
                }
                const idx = store[collectionName].findIndex(
                  i => String(i.id) === documentId || String(i.studentId) === documentId || String(i.teacherCode) === documentId
                );
                if (idx >= 0) {
                  store[collectionName][idx] = {
                    ...(options?.merge ? store[collectionName][idx] : {}),
                    ...data,
                    id: documentId
                  };
                } else {
                  store[collectionName].push({ ...data, id: documentId });
                }
              }
              writeLocalStore(store);
            }

            // Persist to remote Firestore (use updateMask.fieldPaths when merge: true)
            try {
              const keys = Object.keys(data).filter(k => data[k] !== undefined);
              if (options?.merge && keys.length === 0) return;

              const maskParams = options?.merge
                ? keys.map(k => `updateMask.fieldPaths=${encodeURIComponent(k)}`).join('&')
                : '';
              const sep = keyQuery ? '&' : '?';
              const targetUrl = maskParams
                ? `${baseUrl}/${collectionName}/${encodedId}${keyQuery}${sep}${maskParams}`
                : `${baseUrl}/${collectionName}/${encodedId}${keyQuery}`;

              const res = await fetch(targetUrl, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fields: encodeFields(data) })
              });
              if (!res.ok) {
                const errText = await res.text().catch(() => '');
                console.error(`[Firestore REST] SET ${collectionName}/${documentId} failed (HTTP ${res.status}): ${errText}`);
              }
            } catch (e) {
              console.error(`[Firestore REST] SET ${collectionName}/${documentId} network error:`, e);
            }
          },
          async update(data: any) {
            if (collectionName !== 'subjects' && collectionName !== 'chapters') {
              const store = readLocalStore();
              if (collectionName === 'settings' && documentId === 'college_settings') {
                store.collegeSettings = { ...store.collegeSettings, ...data };
              } else {
                if (!Array.isArray(store[collectionName])) {
                  store[collectionName] = [];
                }
                const idx = store[collectionName].findIndex(
                  i => String(i.id) === documentId || String(i.studentId) === documentId || String(i.teacherCode) === documentId
                );
                if (idx >= 0) {
                  store[collectionName][idx] = { ...store[collectionName][idx], ...data };
                } else {
                  store[collectionName].push({ ...data, id: documentId });
                }
              }
              writeLocalStore(store);
            }

            try {
              const keys = Object.keys(data).filter(k => data[k] !== undefined);
              if (keys.length === 0) return;

              const maskParams = keys.map(k => `updateMask.fieldPaths=${encodeURIComponent(k)}`).join('&');
              const sep = keyQuery ? '&' : '?';
              const targetUrl = `${baseUrl}/${collectionName}/${encodedId}${keyQuery}${sep}${maskParams}`;

              const res = await fetch(targetUrl, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fields: encodeFields(data) })
              });
              if (!res.ok) {
                const errText = await res.text().catch(() => '');
                console.error(`[Firestore REST] UPDATE ${collectionName}/${documentId} failed (HTTP ${res.status}): ${errText}`);
              }
            } catch (e) {
              console.error(`[Firestore REST] UPDATE ${collectionName}/${documentId} network error:`, e);
            }
          },
          async delete() {
            if (collectionName !== 'subjects' && collectionName !== 'chapters') {
              const store = readLocalStore();
              if (Array.isArray(store[collectionName])) {
                store[collectionName] = store[collectionName].filter(
                  i => String(i.id) !== documentId && String(i.studentId) !== documentId && String(i.teacherCode) !== documentId
                );
                writeLocalStore(store);
              }
            }

            try {
              const res = await fetch(`${baseUrl}/${collectionName}/${encodedId}${keyQuery}`, {
                method: 'DELETE'
              });
              if (!res.ok && res.status !== 404) {
                const errText = await res.text().catch(() => '');
                console.error(`[Firestore REST] DELETE ${collectionName}/${documentId} failed (HTTP ${res.status}): ${errText}`);
              }
            } catch (e) {
              console.error(`[Firestore REST] DELETE ${collectionName}/${documentId} network error:`, e);
            }
          }
        };
      }
    };
  }
};



