import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native';


import { NavigationContainer } from '@react-navigation/native'
import AuthNavigator from './app/navigation/authNavigation';
import AppNavigator from './app/navigation/AppNavigator';
import AuthContext from './app/auth/context';

import Testing from './app/screens/testScreen';
// Testing Screen - Delete later
import RequestRecoveryDigits from './app/screens/RequestRecoveryDigits';
export default function App() {
  const [user, setUser] = useState();
  const [isCreator, setCreatorStatus] = useState(false);

  return (
    <AuthContext.Provider value={{user, setUser, setCreatorStatus, isCreator}}>
      <NavigationContainer>
        {user ? <AppNavigator/> : <AuthNavigator />}
        {/* <SettingsNavigator /> */}
        
      </NavigationContainer>
    </AuthContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
