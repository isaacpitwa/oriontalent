import { useEffect, useCallback, useState, useContext } from "react";
import { StyleSheet, View, Text, Button } from 'react-native'
import { Avatar  } from 'react-native-paper'
import AppChip from '../components/AppChip';
import CategoryItem from "../components/CategoryItem";
import Screen from "../components/Screen";
import useAuth from "../auth/useAuth";
import { Switch, IconButton } from 'react-native-paper';
import AuthContext from "../auth/context";
import routes from "../navigation/routes";
import SettingsScreen from "./Settings";

const ProfileScreen = ({ navigation }) => {
    const [isSwitchOn, setIsSwitchOn] = useState(false);
    const [activePage, setActivePage] = useState('profile');

    const { logOut } = useAuth();
    const { user, isCreator, setCreatorStatus } = useContext(AuthContext);
    const { lastLogin, fullname, location, skill_categories, user : email } = user;

    const onToggleSwitch = () => {
        setIsSwitchOn(!isSwitchOn);
        setCreatorStatus(!isSwitchOn);
    }

    const goToSettings = () => {
        navigation.navigate(routes.SETTINGSSCREEN);
    }


    if (activePage === 'settings') {
        return (
            <SettingsScreen setActivePage={setActivePage} navigation={navigation} />
        )
    }

    return (
        <Screen style={styles.container}>
            <View style={styles.topRow}>
                <View style={styles.toggleSwitch}>
                    <Switch value={isSwitchOn} onValueChange={onToggleSwitch} />
                    {
                        isSwitchOn ? <Text style={styles.label}>Creator</Text> : <Text style={styles.label}>Follower</Text>
                    }
                </View>
                <View style={styles.settings}>
                    <IconButton 
                        icon="cog-outline"
                        size={20}
                        onPress={goToSettings}
                    />
                </View>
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
    topRow:{
        height: "5%",
        flexDirection:"row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    toggleSwitch:{
        flexDirection:"row",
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
    label: {
        marginLeft: 10,
        marginRight: 10,
    },
    rightSection: {
        flexDirection: "row"
    },
    settings: {
        flexDirection:"row",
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