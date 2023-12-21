import { View, Text, StyleSheet } from 'react-native';

function SettingsDetailsScreen ({navigation}) {
    return (
<<<<<<< HEAD
        <View style={styles.container}>
            <Text>Settings Details Screen  </Text>
            <Text style={styles.text}>You are in the {detailPage} Settings page.</Text>
=======
        <View  testID="settings-details-screen-container" style={styles.container}>
            <Text>Settings Details Screen  </Text>
            <Text style={styles.text}>You are in the detailPage Settings page.</Text>
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 40,
    }
});

export default SettingsDetailsScreen;