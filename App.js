import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native';
import {StatusBar} from 'expo-status-bar';

import { NavigationContainer } from '@react-navigation/native'
import AuthNavigator from './app/navigation/authNavigation';
import AppNavigator from './app/navigation/AppNavigator';
import AuthContext from './app/auth/context';


export default function App() {
  const [user, setUser] = useState();
  const [isCreator, setCreatorStatus] = useState(false);


  return (
    <AuthContext.Provider value={{user, setUser, setCreatorStatus, isCreator}}>
      <NavigationContainer>
        {user ? <AppNavigator/> : <AuthNavigator />}
      </NavigationContainer>
      <StatusBar style="dark" />
    </AuthContext.Provider>

  );
}
