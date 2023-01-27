import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import WelcomeSreen from './app/screens/WelcomeScreen';
import Signin from './app/screens/Signin';
import SignupFirst from './app/screens/SignupFirst';
import SignupSecond from './app/screens/SignupSecond';
import FeedScreen from './app/screens/FeedScreen';

export default function App() {
  return (
    // <WelcomeSreen />
    <FeedScreen />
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
