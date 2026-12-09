import { initializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  setDoc,
} from "firebase/firestore/lite";

import type { Category } from "../../store/categories/category.types";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const firebaseApp = initializeApp(firebaseConfig);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);

export const signInWithGooglePopup = () => signInWithPopup(auth, googleProvider);

export const getCategoriesAndDocuments = async (): Promise<Category[]> => {
  const querySnapshot = await getDocs(collection(db, "categories"));
  return querySnapshot.docs.map((docSnapshot) => docSnapshot.data() as Category);
};

export type AdditionalInformation = {
  displayName?: string;
};

export type UserData = {
  id: string;
  displayName: string;
  email: string;
  createdAt: string;
};

type StoredUserData = {
  displayName: string | null;
  email: string | null;
  createdAt: Date | { toDate: () => Date };
};

const toIsoString = (value: StoredUserData["createdAt"]) =>
  (value instanceof Date ? value : value.toDate()).toISOString();

export const createUserDocumentFromAuth = async (
  userAuth: User,
  additionalInformation: AdditionalInformation = {},
): Promise<UserData> => {
  const userDocRef = doc(db, "users", userAuth.uid);
  const userSnapshot = await getDoc(userDocRef);

  if (userSnapshot.exists()) {
    const data = userSnapshot.data() as StoredUserData;
    return {
      id: userAuth.uid,
      displayName: data.displayName ?? userAuth.displayName ?? "",
      email: data.email ?? userAuth.email ?? "",
      createdAt: toIsoString(data.createdAt),
    };
  }

  const createdAt = new Date();
  const newUser: StoredUserData = {
    displayName: userAuth.displayName,
    email: userAuth.email,
    createdAt,
    ...additionalInformation,
  };
  await setDoc(userDocRef, newUser);

  return {
    id: userAuth.uid,
    displayName: newUser.displayName ?? "",
    email: newUser.email ?? "",
    createdAt: createdAt.toISOString(),
  };
};

export const createAuthUserWithEmailAndPassword = (
  email: string,
  password: string,
) => createUserWithEmailAndPassword(auth, email, password);

export const signInAuthUserWithEmailAndPassword = (
  email: string,
  password: string,
) => signInWithEmailAndPassword(auth, email, password);

export const signOutUser = () => signOut(auth);

export const getCurrentUser = (): Promise<User | null> =>
  new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (userAuth) => {
        unsubscribe();
        resolve(userAuth);
      },
      reject,
    );
  });
