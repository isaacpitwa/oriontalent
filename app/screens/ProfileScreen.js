import { useEffect, useCallback, useState } from "react";
import { StyleSheet, View, Text } from 'react-native'
import { Avatar  } from 'react-native-paper'

import Screen from "../components/Screen";

import me from '../api/me'

const ProfileScreen = () => {
    // Retrival and storing of user data for profile screen
    const [user, setUser] = useState();
    const [loading, setLoading] = useState(false);
    const fetchProfile = useCallback(async () => {
        const { data } = await me.getuser();
        console.log(data);
        setUser(data);
    }, []);

    useEffect(() => {
        setLoading(true);
        fetchProfile().catch((error) => console.log(error));
        setLoading(false);
        console.log(user);
    }, [fetchProfile]);

    return (
        <Screen style={styles.container}>
            {!loading && user && 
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