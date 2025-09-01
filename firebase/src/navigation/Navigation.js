import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import Splash from '../screens/SplashScreen';
import Login from '../screens/LoginScreen';
import TabNavigator from './TabNavigator';
import LateArrivalsScreen from '../screens/LateArrivalsScreen';
import EarlyArrivalsScreen from '../screens/EarlyArrivalsScreen';

import { AuthContext } from '../context/AuthContext.js';

export default function Navigation() {
  const Stack = createNativeStackNavigator();
  const { authToken, loading } = useContext(AuthContext);

  if (loading) {
    return <Splash />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!authToken ? (
          // Si el usuario no está autenticado, va al Login
          <Stack.Screen name="Login" component={Login} />
        ) : (
          // Si el usuario está autenticado, va al TabNavigator
          <>
            <Stack.Screen name="TabNavigator" component={TabNavigator} />
            {/* Aca se pueden agregan las pantallas de LateArrivals y EarlyArrivals*/}
            <Stack.Screen name="LateArrivals" component={LateArrivalsScreen} />
            <Stack.Screen name="EarlyArrivals" component={EarlyArrivalsScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}