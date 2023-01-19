import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import WelcomeSreen from './app/screens/WelcomeScreen';
import Signin from './app/screens/Signin';
import Signup from './app/screens/Signup';

export default function App() {
  return (
    // <WelcomeSreen />
    <Signup />
    // <Signin />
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
