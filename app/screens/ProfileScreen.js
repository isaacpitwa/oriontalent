import react from "react";
import { StyleSheet, View, Text } from 'react-native'
import { Avatar } from 'react-native-paper'

import Screen from "../components/Screen";

const ProfileScreen = () => {
    return (
        <Screen style={styles.container}>
            <View style={styles.profileSection}>
                <View style={styles.leftSection}>
                    <Avatar.Image size={100} source={require("../assets/placeholder_profile.jpg")} />
                </View>
                <View style={styles.rightSection}>

                </View>
            </View>
            <View style={styles.content}>
                <Text>Content</Text>
            </View>
        </Screen>
    );
};

const styles = StyleSheet.create({
    container: {

    },
    profileSection: {
        flex: 1,
        backgroundColor: "red",
        flexDirection: "row",
        height: "30%"
    },
    leftSection: {
        flex: 1,
        backgroundColor: "blue"
    },
    rightSection: {
        flex: 1,
        backgroundColor: "green"
    },
    content: {
        flex: 1,
    }
});

export default ProfileScreen;