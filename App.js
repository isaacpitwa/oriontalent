import Bugsnag from '@bugsnag/expo';
import { useState, useEffect } from 'react'

import { NavigationContainer } from '@react-navigation/native'
import AuthNavigator from './app/navigation/authNavigation';
import AppNavigator from './app/navigation/AppNavigator';
import AuthContext from './app/auth/context';

import { navigationRef } from './app/navigation/rootnavigation';
import { StatusBar } from 'expo-status-bar';
import authStorage from './app/auth/storage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

Bugsnag.start();
export default function App() {
  const [user, setUser] = useState();
  const [isCreator, setCreatorStatus] = useState(false);

  useEffect(() => {
    const restoreUser = async () => {
      const user = await authStorage.getUser();
      console.log("User FRomes restored", user)
      if (user) {
        setUser(user);
        setCreatorStatus(user.isCreator);
      }
    };
    restoreUser();
  }, []);

  const client = new QueryClient();

  return (
    <QueryClientProvider client={client}>
    <AuthContext.Provider value={{ user, setUser, setCreatorStatus, isCreator }}>
      <StatusBar style="dark" />
      <NavigationContainer ref={navigationRef} >
        {user ? <AppNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    </AuthContext.Provider>
    </QueryClientProvider>

  );
}
