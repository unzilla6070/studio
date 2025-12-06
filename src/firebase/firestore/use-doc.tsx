'use client';
import { useState, useEffect } from 'react';
import {
  doc,
  onSnapshot,
  DocumentReference,
  DocumentData,
} from 'firebase/firestore';
import { useFirestore } from '..';
import { errorEmitter } from '../error-emitter';
import {
  FirestorePermissionError,
  type SecurityRuleContext,
} from '../errors';

export function useDoc<T>(path: string | null, id: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore || !path) {
      setData(null);
      setLoading(false);
      return;
    }
    
    setLoading(true);
    const docRef = id ? doc(firestore, path, id) : doc(firestore, path);

    const unsubscribe = onSnapshot(docRef, (doc) => {
      if (doc.exists()) {
        setData({ ...doc.data(), id: doc.id } as T);
      } else {
        setData(null);
      }
      setLoading(false);
    },
    async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: docRef.path,
          operation: 'get',
        } satisfies SecurityRuleContext);

        errorEmitter.emit('permission-error', permissionError);

        setLoading(false);
        setData(null);
      }
    );


    return () => unsubscribe();
  }, [firestore, path, id]);

  return { data, loading };
}
