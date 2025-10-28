import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Check if all required environment variables are present
const requiredEnvVars = [
    'NEXT_PUBLIC_FIREBASE_API_KEY',
    'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
    'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
    'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET',
    'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
    'NEXT_PUBLIC_FIREBASE_APP_ID'
];

const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
    console.warn(`Firebase is not configured. Missing environment variables: ${missingEnvVars.join(', ')}. Using dummy values.`);
    // Using dummy values to avoid app crash during build or development without firebase configured.
    // The app will not work with firebase services.
    if (!firebaseConfig.apiKey) firebaseConfig.apiKey = 'dummy-key';
    if (!firebaseConfig.authDomain) firebaseConfig.authDomain = 'dummy-project.firebaseapp.com';
    if (!firebaseConfig.projectId) firebaseConfig.projectId = 'dummy-project';
    if (!firebaseConfig.storageBucket) firebaseConfig.storageBucket = 'dummy-project.appspot.com';
    if (!firebaseConfig.messagingSenderId) firebaseConfig.messagingSenderId = 'dummy-sender-id';
    if (!firebaseConfig.appId) firebaseConfig.appId = 'dummy-app-id';
}


const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
