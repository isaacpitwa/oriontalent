import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import WelcomeSreen from './app/screens/WelcomeScreen';
import Signin from './app/screens/Signin';
import SignupFirst from './app/screens/SignupFirst';
import SignupSecond from './app/screens/SignupSecond';
import FeedScreen from './app/screens/FeedScreen';
import ProfilePage from './app/screens/testScreen';
// import InterestsPage from './app/screens/InterestsPage';
import { Provider as PaperProvider } from 'react-native-paper'
import theme from './app/config/theme';

export default function App() {
  return (
    <PaperProvider theme={theme}>
        <SignupFirst />
        {/* <SignupSecond /> */}
        {/* <WelcomeSreen/> */}
         {/* <Signin /> */}
    </PaperProvider>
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
