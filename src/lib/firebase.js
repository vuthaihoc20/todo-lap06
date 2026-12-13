import { initializeApp } from 'firebase/app'
import { getCrashlytics, recordError } from '@firebase/crashlytics'

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

export const app = !import.meta.env.TEST && config.apiKey && config.appId && config.projectId
  ? initializeApp(config) : null

let crashlytics
if (app) {
  try {
    crashlytics = getCrashlytics(app, { appVersion: import.meta.env.VITE_APP_VERSION })
  } catch {
    console.warn('Không thể khởi động Crashlytics.')
  }
}

export function reportStorageError() {
  // Do not send JSON.parse messages that may contain task text.
  if (crashlytics) recordError(crashlytics, new Error('Invalid todos in localStorage'))
}
