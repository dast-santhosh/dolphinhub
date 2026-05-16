import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCN0T3zFDZAWQqoLVvjYl6uw7lbgIkLk4Q",
  authDomain: "dolphinhub-in.firebaseapp.com",
  projectId: "dolphinhub-in",
  storageBucket: "dolphinhub-in.firebasestorage.app",
  messagingSenderId: "555329690953",
  appId: "1:555329690953:web:78aeb9b744804190a88e98"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
