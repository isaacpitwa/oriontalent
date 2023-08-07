import { StyleSheet, View, Text, Button, TouchableOpacity } from 'react-native'
import useAuth from "../auth/useAuth";

const settingsSections = [
    { title: 'Profile Settings', detailPage: 'Profile' },
    { title: 'Privacy Settings', detailPage: 'Privacy' },
    { title: 'Notification Settings', detailPage: 'Notification' },  
];


const SettingsScreen = ({setActivePage, navigation}) => {
    const { logOut } = useAuth();

    const goToProfile = () => {
        setActivePage('profile');
    }   

    return (
        <View style={styles.container}>
            <Text>Settings Screen</Text>
            {settingsSections.map((section, index) => (
                <TouchableOpacity
                key={index}
                style={styles.item}
                onPress={() => navigation.navigate('SettingsDetails', { detailPage: section.detailPage })}
                >
                <Text style={styles.text}>{section.title}</Text>
                </TouchableOpacity>
            ))}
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