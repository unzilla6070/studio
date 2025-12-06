'use client';

import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import { useAuth } from '..';

export const signInWithGoogle = async () => {
  const auth = useAuth();
  if (!auth) {
    console.error('Firebase Auth is not initialized.');
    return;
  }
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error) {
    console.error('Error signing in with Google: ', error);
  }
};

export const logout = async () => {
  const auth = useAuth();
  if (!auth) {
    console.error('Firebase Auth is not initialized.');
    return;
  }
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Error signing out: ', error);
  }
};
