import { useEffect, useCallback, useState } from "react";
import { StyleSheet, View, Text, Button } from 'react-native'
import { Avatar  } from 'react-native-paper'

import Screen from "../components/Screen";
import useAuth from "../auth/useAuth";

const ProfileScreen = () => {

    const { user, logOut } = useAuth();
    console.log(user);
    return (
        <Screen style={styles.container}>
            {user && 
                <>
                    <View style={styles.profileSection}>
                        <View style={styles.leftSection}>
                            <Avatar.Image size={100} source={{
                                uri: user.profileImage
                            }} />
                        </View>
                        <View style={styles.rightSection}>
                            <View style={styles.mediaSection}>
                                
                            </View>
                        </View>
                    </View>
                    <View style={styles.content}>
                            <Button title="Logout" onPress={() => logOut()} />
                    </View>
                    <View style={styles.content}>
                        <Text>Content</Text>
                    </View>
                </>
            }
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
        backgroundColor: "green",
        flexDirection: "column"
    },
    mediaSection:{
        backgroundColor: "yellow",
    },
    content: {
        flex: 1,
    }
});

export default ProfileScreen;