import { StyleSheet, View, Text, Button } from 'react-native'
import useAuth from "../auth/useAuth";


const SettingsScreen = ({setActivePage}) => {
    const { logOut } = useAuth();

    const goToProfile = () => {
        setActivePage('profile');
    }   

    return (
        <View style={styles.container}>
            <Text>Settings Screen</Text>
            <Button title="Back to Profile" onPress={goToProfile} />
            <Button title="Log Out" onPress={logOut} />
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        paddingTop: 40,
    }
});

export default SettingsScreen;