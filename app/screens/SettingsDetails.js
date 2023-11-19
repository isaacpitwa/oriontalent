

import { View, Text, StyleSheet } from 'react-native';

const SettingsDetailsScreen = ({ route }) => {

    const { detialPage } = route.params;

    return (
        <View style={styles.container}>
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