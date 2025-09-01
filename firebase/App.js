import React from "react";
import Navigation from "./src/navigation/Navigation"; 
import { AuthProvider } from "./src/context/FirebaseContext.js";

export default function App() {
  return (
    //warap de toda la app con el provider, este provee el contexto a toda la app
    <AuthProvider>
      <Navigation />
    </AuthProvider>
  );
}