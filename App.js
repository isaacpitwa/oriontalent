<<<<<<< HEAD
import { useState } from 'react'
=======
import { useState, useEffect } from 'react'
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
import { StyleSheet, Text, View } from 'react-native';

import { NavigationContainer } from '@react-navigation/native'
import AuthNavigator from './app/navigation/authNavigation';
import AppNavigator from './app/navigation/AppNavigator';
import AuthContext from './app/auth/context';

<<<<<<< HEAD
=======
import { navigationRef } from './app/navigation/rootnavigation';
import { StatusBar } from 'expo-status-bar';
import authStorage from './app/auth/storage';
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09

export default function App() {
  const [user, setUser] = useState();
  const [isCreator, setCreatorStatus] = useState(false);

<<<<<<< HEAD

  return (
    <AuthContext.Provider value={{user, setUser, setCreatorStatus, isCreator}}>
      <NavigationContainer>
        {user ? <AppNavigator/> : <AuthNavigator />}
=======
  useEffect(() => {
    const restoreUser = async () => {
      const user = await authStorage.getUser();
      if (user) {
        setUser(user);
        setCreatorStatus(user.isCreator);
      }
    };
    restoreUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, setCreatorStatus, isCreator }}>
      <StatusBar style="dark" />
      <NavigationContainer ref={navigationRef} >
        {user ? <AppNavigator /> : <AuthNavigator />}
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
      </NavigationContainer>
    </AuthContext.Provider>

  );
}
