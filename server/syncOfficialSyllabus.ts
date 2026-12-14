import fs from 'fs';
import path from 'path';
import { firestore } from './firebaseAdmin.js';
import { OFFICIAL_THEORY_SUBJECTS, OFFICIAL_CHAPTERS } from '../src/data/officialSyllabus';

const UNTOUCHED_COLLECTIONS = [
  'users',
  'attendance',
  'syllabusDocs',
  'notices',
  'chatSessions',
  'chatMessages',
  'videos',
  'settings',
  'syllabusVersions',
  'auditLogs',
  'emailLogs',
  'recheckLogs',
  'notifications'
];

function stripUndefined<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

async function runInBatches<T>(items: T[], batchSize: number, fn: (item: T) => Promise<void>) {
  for (let i = 0; i < items.length; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    await Promise.all(chunk.map(fn));
  }
}

async function main() {
  console.log('=== SPPU Official Syllabus Sync (FY, SY, TY B.Sc. IT Theory) ===');
  console.log(`Target dataset: ${OFFICIAL_THEORY_SUBJECTS.length} subjects, ${OFFICIAL_CHAPTERS.length} chapters`);

  // 1. Pre-flight check of untouched collections
  const preCounts: Record<string, number> = {};
  for (const col of UNTOUCHED_COLLECTIONS) {
    const snap = await firestore.collection(col).get();
    preCounts[col] = snap.size;
  }
  console.log('Pre-flight untouched collection counts:', JSON.stringify(preCounts));

  // 2. Delete existing outdated/fabricated subjects and chapters in Firestore (and local store)
  const existingSubsSnap = await firestore.collection('subjects').get();
  const existingChapsSnap = await firestore.collection('chapters').get();
  console.log(`Found existing Firestore subjects=${existingSubsSnap.size}, chapters=${existingChapsSnap.size}. Deleting...`);

  await runInBatches(existingSubsSnap.docs, 10, async doc => {
    await firestore.collection('subjects').doc(doc.id).delete();
  });
  await runInBatches(existingChapsSnap.docs, 15, async doc => {
    await firestore.collection('chapters').doc(doc.id).delete();
  });

  // Ensure local store has zero residual subjects/chapters before writing clean dataset
  const storePath = path.join(process.cwd(), 'data', 'cms_store.json');
  if (fs.existsSync(storePath)) {
    const store = JSON.parse(fs.readFileSync(storePath, 'utf8'));
    store.subjects = [];
    store.chapters = [];
    fs.writeFileSync(storePath, JSON.stringify(store, null, 2), 'utf8');
  }

  // 3. Upsert all 45 official theory subjects and 208 official chapters
  console.log(`Upserting ${OFFICIAL_THEORY_SUBJECTS.length} official subjects...`);
  await runInBatches(OFFICIAL_THEORY_SUBJECTS, 10, async sub => {
    await firestore.collection('subjects').doc(sub.id).set(stripUndefined(sub));
  });

  console.log(`Upserting ${OFFICIAL_CHAPTERS.length} official chapters...`);
  await runInBatches(OFFICIAL_CHAPTERS, 15, async chap => {
    await firestore.collection('chapters').doc(chap.id).set(stripUndefined(chap));
  });

  // 4. Post-flight verification against remote Firestore
  const finalSubsSnap = await firestore.collection('subjects').get();
  const finalChapsSnap = await firestore.collection('chapters').get();

  const finalSubs = finalSubsSnap.docs.map(d => d.data());
  const finalChaps = finalChapsSnap.docs.map(d => d.data());

  const subBySem: Record<number, number> = {};
  const chapBySem: Record<number, number> = {};
  const subSemMap = new Map<string, number>();

  for (const s of finalSubs) {
    const sem = Number(s.semester);
    subBySem[sem] = (subBySem[sem] || 0) + 1;
    subSemMap.set(s.id, sem);
  }
  for (const c of finalChaps) {
    const sem = subSemMap.get(c.subjectId) || 0;
    chapBySem[sem] = (chapBySem[sem] || 0) + 1;
  }

  console.log(`Post-flight Firestore subjects=${finalSubs.length}, chapters=${finalChaps.length}`);
  console.log('Subjects by semester:', JSON.stringify(subBySem));
  console.log('Chapters by semester:', JSON.stringify(chapBySem));

  // Verify IT352MJ and IT310MJ
  const it352 = finalSubs.find(s => s.code === 'IT352MJ');
  const it310 = finalSubs.find(s => s.code === 'IT310MJ');
  console.log('IT352MJ:', it352 ? `${it352.code} — ${it352.name} (sem ${it352.semester})` : 'MISSING');
  console.log('IT310MJ present?:', Boolean(it310));

  // Verify untouched collections remain identical
  const postCounts: Record<string, number> = {};
  let mismatch = false;
  for (const col of UNTOUCHED_COLLECTIONS) {
    const snap = await firestore.collection(col).get();
    postCounts[col] = snap.size;
    if (postCounts[col] !== preCounts[col]) {
      console.error(`MISMATCH in ${col}: pre=${preCounts[col]} post=${postCounts[col]}`);
      mismatch = true;
    }
  }
  console.log('Post-flight untouched collection counts:', JSON.stringify(postCounts));

  // Verify local store matches cleanly
  let localSubsCount = 0;
  let localChapsCount = 0;
  if (fs.existsSync(storePath)) {
    const store = JSON.parse(fs.readFileSync(storePath, 'utf8'));
    localSubsCount = Array.isArray(store.subjects) ? store.subjects.length : 0;
    localChapsCount = Array.isArray(store.chapters) ? store.chapters.length : 0;
  }
  console.log(`Local cms_store.json: subjects=${localSubsCount}, chapters=${localChapsCount}`);

  if (
    finalSubs.length !== 45 ||
    finalChaps.length !== 208 ||
    !it352 ||
    it352.name !== 'Software Testing' ||
    it310 ||
    mismatch ||
    localSubsCount !== 45 ||
    localChapsCount !== 208
  ) {
    throw new Error('Post-flight verification FAILED!');
  }

  console.log('=== VERIFICATION PASSED 100% ===');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
