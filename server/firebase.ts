import admin from "firebase-admin";
import { getFirestore } from "firebase-admin/firestore";

function parsePrivateKey(key: string | undefined): string | undefined {
  if (!key) return undefined;
  if (key.includes("\\n")) {
    return key.replace(/\\n/g, "\n");
  }
  return key;
}

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = parsePrivateKey(process.env.FIREBASE_PRIVATE_KEY);
const databaseId = process.env.FIREBASE_DATABASE_ID ?? "postiq-db";

if (!projectId || !clientEmail || !privateKey) {
  console.error(
    "❌ Missing Firebase credentials. Check FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY in secrets.",
    {
      hasProjectId: !!projectId,
      hasClientEmail: !!clientEmail,
      hasPrivateKey: !!privateKey,
    }
  );
} else {
  console.log(`🔑 Firebase: connecting to project "${projectId}", database "${databaseId}"`);
}

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId,
      clientEmail,
      privateKey,
    }),
  });
}

export const db = getFirestore(admin.app(), databaseId);