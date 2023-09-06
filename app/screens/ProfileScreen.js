import { useEffect, useCallback, useState, useContext } from "react";
import { StyleSheet, View, Text, Button } from 'react-native'
import { Avatar, Chip } from 'react-native-paper'
import AppChip from '../components/AppChip';
import CategoryItem from "../components/CategoryItem";
import Screen from "../components/Screen";
import useAuth from "../auth/useAuth";
import { Switch, IconButton } from 'react-native-paper';
import routes from "../navigation/routes";
import AuthContext from "../auth/context";

const ProfileScreen = ({ navigation }) => {
    const [isSwitchOn, setIsSwitchOn] = useState(false);

    const { user } = useAuth();
    const { isCreator, setCreatorStatus } = useContext(AuthContext);


    const { lastLogin, fullname, location, skill_categories, user : email } = user;

    const goToSettings = () => {
        navigation.navigate(routes.SETTINGSSCREEN);
    }
    
    const onToggleSwitch = () => {
        setIsSwitchOn(!isSwitchOn);
        setCreatorStatus(!isSwitchOn);
    }


    return (
        <Screen style={styles.container}>
            <View style={styles.topRow}>
                <View style={styles.settings}>
                    <IconButton 
                        icon="cog-outline"
                        size={20}
                        onPress={goToSettings}
                    />
                </View>
            </View>
            
            <View style={{
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",   
            }}>
                <Avatar.Image size={90} source={{ uri: user.profileImage }} />
                <View style={{
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    margin: 20
                }}>
                    <Text style={styles.name}>{fullname}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', margin: 10 }}>
                        <Chip mode="outlined"
                            style={{
                                borderRadius: 30
                            }} 
                            icon="map-marker">
                            {location}
                        </Chip>
                    </View>
                    <View style={{ flexDirection : "row", margin: 10}}>
                        {
                            skill_categories.map((item, index) => (
                                <View key={item} style={styles.locationChip}>
                                    <CategoryItem item={item} />
                                </View>
                            ))
                        }
                    </View>
                    <View style={styles.toggleSwitch}>
                        <Switch value={isSwitchOn} onValueChange={onToggleSwitch} />
                        {
                            isSwitchOn ? <Chip style={styles.label}>Creator</Chip> : <Chip style={styles.label}>Follower</Chip>
                        }
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', margin: 10 }}>
                        <Chip mode="filled"
                                style={{
                                    borderRadius: 30
                                }} 
                                icon="flash">
                                Orion Streak : 0
                            </Chip>
                    </View>
                </View>
            </View>
            {
                isCreator &&
                <View>
                    <Text>Content</Text>
                </View>
            }
        </Screen>
    );
};

const styles = StyleSheet.create({
    container: {

    },
    topRow:{
        height: "5%",
        flexDirection:"row-reverse",
        justifyContent: "space-between",
        alignItems: "center",
    },
    toggleSwitch:{
        flexDirection:"row",
        flexDirection:"row-reverse",
        alignItems: "center",
    },
    infoSection: {
        marginTop:10,
        flexDirection: "column",
    },
    profileSection: {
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
        borderRadius:30,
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