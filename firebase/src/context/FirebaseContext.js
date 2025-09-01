import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, onAuthStateChanged } from "firebase/auth";
import { auth, db, storage, app } from "../lib/firebase.js";

type FirebaseContextType = {
  app: typeof app;
  auth: typeof auth;
  db: typeof db;
  storage: typeof storage;
  user: User | null;
  loading: boolean;
};

const FirebaseContext = createContext<FirebaseContextType | null>(null);

export const FirebaseProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return (
    <FirebaseContext.Provider value={{ app, auth, db, storage, user, loading }}>
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebaseContext = () => {
  const ctx = useContext(FirebaseContext);
  if (!ctx) throw new Error("useFirebaseContext must be used within a FirebaseProvider");
  return ctx;
};
