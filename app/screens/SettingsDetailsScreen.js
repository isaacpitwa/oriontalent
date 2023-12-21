import { View, Text, StyleSheet } from 'react-native';

function SettingsDetailsScreen ({navigation}) {
    return (
        <View  testID="settings-details-screen-container" style={styles.container}>
            <Text>Settings Details Screen  </Text>
            <Text style={styles.text}>You are in the detailPage Settings page.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 40,
    }
});

export default SettingsDetailsScreen;