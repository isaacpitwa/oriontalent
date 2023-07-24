import { useEffect, useCallback, useState, useContext } from "react";
import { StyleSheet, View, Text, Button } from 'react-native'
import { Avatar  } from 'react-native-paper'
import AppChip from '../components/AppChip';
import CategoryItem from "../components/CategoryItem";
import Screen from "../components/Screen";
import useAuth from "../auth/useAuth";
import { Switch } from 'react-native-paper';
import AuthContext from "../auth/context";

const ProfileScreen = () => {
    const [isSwitchOn, setIsSwitchOn] = useState(false);
    const { logOut } = useAuth();
    const { user, isCreator, setCreatorStatus } = useContext(AuthContext);
    const { lastLogin, fullname, location, skill_categories, user : email } = user;

    const onToggleSwitch = () => {
        setIsSwitchOn(!isSwitchOn);
        setCreatorStatus(!isSwitchOn);
    }

    return (
        <Screen style={styles.container}>
            <View style={styles.profileSwitchBar}>
                <Switch value={isSwitchOn} onValueChange={onToggleSwitch} />
                {
                    isSwitchOn ? <Text>Creator</Text> : <Text>Follower</Text>
                }
            </View>
            {user && 
                <>
                    <View style={styles.profileSection}>
                        <View style={styles.leftSection}>
                            <Avatar.Image size={60} source={{
                                uri: user.profileImage
                            }} />
                            <View style={styles.infoSection}>
                                <Text style={styles.name}>{fullname}</Text>
                                <AppChip 
                                    icon="map-marker"
                                    title={location}
                                />
                            </View>
                        </View>
                        <View style={styles.rightSection}>
                            {
                                skill_categories.map((item, index) => (
                                    <View key={item} style={styles.locationChip}>
                                        <CategoryItem item={item} />
                                    </View>
                                ))
                            }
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
    profileSwitchBar:{
        height: "5%",
        flexDirection:"row-reverse",
        alignItems: "center",
    },
    infoSection: {
        margin: 4,
        padding: 4,
    },
    profileSection: {
        // flex: 1,
        flexDirection: "row",
        height:"20%",
    },
    name:{
        margin : 4,
    },
    leftSection: {
        flex: 1,
        maxWidth: "40%",
        padding: 10,
    },
    rightSection: {
        flexDirection: "row"
    },
    mediaSection:{
        flex: 1,
        flexDirection:"column"

    },
    locationChip:{
        margin: 2,
    },
    content: {
        flex: 1,
    }
});

export default ProfileScreen;