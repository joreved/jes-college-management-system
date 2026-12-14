import { firestore } from './firebaseAdmin.js';
import { OFFICIAL_THEORY_SUBJECTS, OFFICIAL_CHAPTERS } from '../src/data/officialSyllabus';

export const officialSubjectsData = OFFICIAL_THEORY_SUBJECTS;
export const officialChaptersData = OFFICIAL_CHAPTERS;

export async function runOfficialMigration() {
  console.log('[Syllabus Migration] Syncing official SPPU B.Sc. IT theory subjects & chapters...');

  const existingSubsSnap = await firestore.collection('subjects').get();
  for (const doc of existingSubsSnap.docs) {
    await firestore.collection('subjects').doc(doc.id).delete();
  }

  const existingChapsSnap = await firestore.collection('chapters').get();
  for (const doc of existingChapsSnap.docs) {
    await firestore.collection('chapters').doc(doc.id).delete();
  }

  for (const subject of OFFICIAL_THEORY_SUBJECTS) {
    await firestore.collection('subjects').doc(subject.id).set(subject);
  }

  for (const chapter of OFFICIAL_CHAPTERS) {
    await firestore.collection('chapters').doc(chapter.id).set(chapter);
  }

  console.log(
    `[Syllabus Migration] Completed: ${OFFICIAL_THEORY_SUBJECTS.length} subjects, ${OFFICIAL_CHAPTERS.length} chapters.`
  );
}
