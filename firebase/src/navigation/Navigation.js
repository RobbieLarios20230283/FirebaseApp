// src/navigation/Navigation.js
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Splash from '../screens/SplashScreen';
import Login from '../screens/LoginScreen';
import Register from '../screens/RegisterScreen'; // 👈 agrega esta import
import TabNavigator from './TabNavigator';
import { AuthContext } from '../context/FirebaseContext.js';

// Crea el stack una sola vez (fuera del componente)
const Stack = createNativeStackNavigator();

export default function Navigation() {
  const { authToken, loading } = useContext(AuthContext);

  // Mientras cargas el estado de auth, muestra el splash
  if (loading) return <Splash />;

  return (
    <NavigationContainer>
      {/* La key ayuda a resetear la navegación al cambiar de estado */}
      <Stack.Navigator key={authToken ? 'app' : 'auth'} screenOptions={{ headerShown: false }}>
        {!authToken ? (
          <>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register} />
          </>
        ) : (
          <Stack.Screen name="TabNavigator" component={TabNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
