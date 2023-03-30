import { useState } from 'react'
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import WelcomeSreen from './app/screens/WelcomeScreen';
import Signin from './app/screens/Signin';
import SignupFirst from './app/screens/SignupFirst';
import SignupSecond from './app/screens/SignupSecond';
import FeedScreen from './app/screens/FeedScreen';
import ProfilePage from './app/screens/ProfileScreen';
import { Provider as PaperProvider } from 'react-native-paper'
import theme from './app/config/theme';
import Test from './app/screens/testScreen';

import AuthContext from './app/auth/context';

export default function App() {
  const [user, setUser] = useState();

  return (
    <AuthContext.Provider value={{user, setUser}}>
      {/* <WelcomeSreen />
      <ProfilePage />
      <Test/> */}
      <SignupFirst/>
      {/* <Signin /> */}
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
