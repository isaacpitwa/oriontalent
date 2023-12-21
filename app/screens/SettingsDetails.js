

import { View, Text, StyleSheet } from 'react-native';

const SettingsDetailsScreen = ({ route }) => {

    const { detialPage } = route.params;

    return (
<<<<<<< HEAD
        <View style={styles.container}>
=======
        <View testID="settings-details-container" style={styles.container}>
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
            <Text>Settings Details Screen  </Text>
            <Text style={styles.text}>You are in the  Settings page.</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingTop: 40,
    }
});


export default SettingsDetailsScreen;