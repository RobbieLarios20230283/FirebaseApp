// src/navigation/Navigation.js
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Splash from '../screens/SplashScreen';
import Login from '../screens/LoginScreen';
import Register from '../screens/RegisterScreen';
import TabNavigator from './TabNavigator';
import { FirebaseContext } from "../context/FirebaseContext";

const Stack = createNativeStackNavigator();

export default function Navigation() {
  const { user, initializing } = useContext(FirebaseContext);

  if (initializing) return <Splash />;

  return (
    <NavigationContainer>
      <Stack.Navigator key={user ? 'app' : 'auth'} screenOptions={{ headerShown: false }}>
        {!user ? (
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
