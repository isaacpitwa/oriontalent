import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native';

import { NavigationContainer } from '@react-navigation/native'
import AuthNavigator from './app/navigation/authNavigation';
import AppNavigator from './app/navigation/AppNavigator';
import AuthContext from './app/auth/context';

import { navigationRef } from './app/navigation/rootnavigation';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [user, setUser] = useState();
  const [isCreator, setCreatorStatus] = useState(false);


  return (
    <AuthContext.Provider value={{user, setUser, setCreatorStatus, isCreator}}>
      <StatusBar style="dark" />
      <NavigationContainer  ref={navigationRef} >
        {user ? <AppNavigator/> : <AuthNavigator />}
      </NavigationContainer>
    </AuthContext.Provider>

  );
}
