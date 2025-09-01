import { useMemo } from "react";
import { app, auth, db, storage } from "../lib/firebase.js";

export function useFirebase() {
  return useMemo(() => ({ app, auth, db, storage }), []);
}
