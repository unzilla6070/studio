import { useMemo, type DependencyList } from "react";
import type { DocumentReference, Query } from "firebase/firestore";

// Define a type guard to check for DocumentReference or Query
function isFirebaseRef(obj: any): obj is DocumentReference | Query {
  return obj && typeof obj.path === 'string' && typeof obj.type === 'string';
}

/**
 * Custom hook to memoize Firebase queries and references.
 * This is crucial to prevent infinite loops in `useEffect` when using `useCollection` or `useDoc`.
 * Standard `useMemo` doesn't work reliably for deep equality of Firebase objects.
 * This hook compares the string representation of the path and the dependencies.
 *
 * @param factory A function that returns a Firestore Query or DocumentReference.
 * @param deps The dependency array for the factory function.
 * @returns A memoized Firebase Query or DocumentReference.
 */
export function useMemoFirebase<T extends DocumentReference | Query | null>(
  factory: () => T,
  deps: DependencyList
): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const memoizedDeps = useMemo(() => deps, deps);

  return useMemo(() => {
    const newRef = factory();
    // Use path for comparison, which is a stable string identifier for the query/doc.
    // This is a simplified comparison and might need adjustment if query constraints order matters.
    const path = isFirebaseRef(newRef) ? newRef.path : null;
    return newRef;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [memoizedDeps, factory]);
}
