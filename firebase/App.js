import React from 'react';
import { FirebaseProvider } from './src/context/FirebaseContext';
import Navigation from './src/navigation/Navigation';

export default function App() {
  return (
    <FirebaseProvider>
      <Navigation />
    </FirebaseProvider>
  );
}
