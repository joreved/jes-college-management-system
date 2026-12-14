import fs from 'fs';
import path from 'path';
import { firestore } from './firebaseAdmin.js';

export async function runFirestoreMigration() {
  console.log('--- STARTING FIRESTORE MIGRATION ---');

  const DATA_DIR = path.join(process.cwd(), 'data');
  const DB_FILE = path.join(DATA_DIR, 'cms_store.json');

  let storeData: any = {};
  if (fs.existsSync(DB_FILE)) {
    try {
      storeData = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
      console.log('Successfully read local store file: data/cms_store.json');
    } catch (e) {
      console.error('Failed to parse cms_store.json for migration', e);
    }
  }

  // Helper batch saver to prevent duplicates
  async function migrateCollection(collectionName: string, items: any[], idKey = 'id') {
    if (!items || !Array.isArray(items) || items.length === 0) {
      console.log(`Collection [${collectionName}]: No local items to migrate.`);
      return;
    }

    let addedCount = 0;
    let skippedCount = 0;

    for (const item of items) {
      const docId = item[idKey] || item.id || item._id;
      if (!docId) continue;

      const docRef = firestore.collection(collectionName).doc(String(docId));
      const snapshot = await docRef.get();

      if (!snapshot.exists) {
        // Clean undefined values for Firestore
        const cleanItem: any = {};
        for (const [k, v] of Object.entries(item)) {
          if (v !== undefined) {
            cleanItem[k] = v;
          }
        }
        await docRef.set(cleanItem);
        addedCount++;
      } else {
        skippedCount++;
      }
    }

    console.log(`Collection [${collectionName}]: Migrated ${addedCount} new docs (${skippedCount} already existed).`);
  }

  // 1. Users Migration
  if (storeData.users && Array.isArray(storeData.users)) {
    await migrateCollection('users', storeData.users, 'id');
  }

  // 2. Attendance Migration
  if (storeData.attendance) {
    await migrateCollection('attendance', storeData.attendance, 'id');
  }

  // 3. Recheck Logs
  if (storeData.recheckLogs) {
    await migrateCollection('recheckLogs', storeData.recheckLogs, 'id');
  }

  // 4. Subjects
  if (storeData.subjects) {
    await migrateCollection('subjects', storeData.subjects, 'id');
  }

  // 5. Chapters
  if (storeData.chapters) {
    await migrateCollection('chapters', storeData.chapters, 'id');
  }

  // 6. Syllabus Docs
  if (storeData.syllabusDocs) {
    await migrateCollection('syllabusDocs', storeData.syllabusDocs, 'id');
  }

  // 7. Syllabus Versions
  if (storeData.syllabusVersions) {
    await migrateCollection('syllabusVersions', storeData.syllabusVersions, 'id');
  }

  // 8. Videos
  if (storeData.videos) {
    await migrateCollection('videos', storeData.videos, 'id');
  }

  // 9. Notices
  if (storeData.notices) {
    await migrateCollection('notices', storeData.notices, 'id');
  }

  // 10. Notifications
  if (storeData.notifications) {
    await migrateCollection('notifications', storeData.notifications, 'id');
  }

  // 11. Chat Sessions
  if (storeData.chatSessions) {
    await migrateCollection('chatSessions', storeData.chatSessions, 'id');
  }

  // 12. Chat Messages
  if (storeData.chatMessages) {
    await migrateCollection('chatMessages', storeData.chatMessages, 'id');
  }

  // 13. College Settings
  if (storeData.collegeSettings) {
    const settingsRef = firestore.collection('settings').doc('college_settings');
    const snap = await settingsRef.get();
    if (!snap.exists) {
      await settingsRef.set(storeData.collegeSettings);
      console.log('Collection [settings]: Migrated college_settings document.');
    }
  }

  // 14. Audit Logs
  if (storeData.auditLogs) {
    await migrateCollection('auditLogs', storeData.auditLogs, 'id');
  }

  // 15. Email Logs
  if (storeData.emailLogs) {
    await migrateCollection('emailLogs', storeData.emailLogs, 'id');
  }

  console.log('--- FIRESTORE MIGRATION COMPLETE ---');
}
