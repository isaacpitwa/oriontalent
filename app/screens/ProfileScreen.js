import { useEffect, useCallback, useState, useContext } from "react";
import { StyleSheet, View, Text, ScrollView, FlatList } from 'react-native'
<<<<<<< HEAD
import { Avatar, Chip } from 'react-native-paper'
=======
import { ActivityIndicator, Avatar, Chip } from 'react-native-paper'
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
import AppChip from '../components/AppChip';
import CategoryItem from "../components/CategoryItem";
import Screen from "../components/Screen";
import useAuth from "../auth/useAuth";
import { Switch, IconButton } from 'react-native-paper';
import routes from "../navigation/routes";
import AuthContext from "../auth/context";
import useApi from "../hooks/useApi";
import meApi from '../api/me'
import Feed from "../components/feed/Feed";
import colours from "../config/colours";
<<<<<<< HEAD

const ProfileScreen = ({ navigation }) => {
    const [isSwitchOn, setIsSwitchOn] = useState(false);
    const { user } = useAuth();
    const [flatListHeight, setFlatListHeight] = useState(0);

    const { data, error, loading, request: getMyposts } = useApi(() => meApi.getMyposts(user.user));

    const { isCreator, setCreatorStatus } = useContext(AuthContext);

=======
import authStorage from "../auth/storage";
import FeedSkeleton from "../components/feed/FeekSkeleton";

const ProfileScreen = ({ navigation }) => {
    const { user } = useAuth();
    const { data, error, loading, request: getMyposts , errorMessage} = useApi(() => meApi.getMyposts(user.user));
    const { isCreator, setCreatorStatus } = useContext(AuthContext);
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
    const { lastLogin, fullname, location, skill_categories, user : email } = user;
    const [isSwitchOn, setIsSwitchOn] = useState(user.isCreator);

<<<<<<< HEAD
    const goToSettings = () => {
        navigation.navigate(routes.SETTINGSSCREEN);
    }

    const onToggleSwitch = async () => {
        setIsSwitchOn(!isSwitchOn);
        setCreatorStatus(!isSwitchOn);
        if(!isSwitchOn){
            getMyposts().catch(error => console.error('Error:', error));
        }
    }

    const renderPostsHeader = () => (
        <View key={2} style={{ backgroundColor:colours.backgroundShade ,zIndex: 1 }} >
            <Text style={{ fontSize: 20, fontWeight: 'bold', padding: 10 }}>Posts</Text>
        </View>
    );

    const renderContent = () => (
        <View key={1}>
=======

    const goToSettings = () => {
        navigation.navigate(routes.SETTINGSSCREEN);
    }

    const onToggleSwitch = async () => {
        setIsSwitchOn(!isSwitchOn);
        setCreatorStatus(!isSwitchOn);
        await authStorage.setIsCreator(!isSwitchOn);
        if(!isSwitchOn){
            getMyposts().catch(error => console.error('Error:', error));
        }
    }

    useEffect(() => {
        if(isCreator && isSwitchOn){
            getMyposts().catch(error => console.error('Error:', error));
        }
    },[]);

    const renderPostsHeader = () => (
        <View key={2} style={{ backgroundColor:colours.backgroundShade ,zIndex: 1 }} >
            <Text style={{ fontSize: 20, fontWeight: 'bold', padding: 10 }}>Posts</Text>
        </View>
    );

    const renderContent = () => (
        <View  key={1}>
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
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
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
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
        </View>
    );

    const rendermyFeed = () => (
        <View key={3}>
            {
<<<<<<< HEAD
                data.length > 0 && !loading &&
                data.map((item, index) => (
                    <Feed 
                        key={item._id}
                        avatar={item.author.profileImage ? {uri: item.author.profileImage} : require("../assets/icon.png")}
                        title={item.content} 
                        feed_id={item._id}
                        feedImages={item.image_urls}
                        numOfComments={12}
                        numOfLikes={23}
                        author={item.author}
                        clickOnAuthor={console.log("clicked")}
                    />
                ))
            }
=======
                loading && <FeedSkeleton />
            }
            {
                data.length > 0 && !loading &&
                data.map((item, index) => (
                    <Feed 
                        key={item._id}
                        avatar={item.author.profileImage ? {uri: item.author.profileImage} : require("../assets/icon.png")}
                        title={item.content} 
                        feed_id={item._id}
                        feedImages={item.image_urls}
                        numOfComments={12}
                        numOfLikes={23}
                        author={item.author}
                        clickOnAuthor={() => {return null}}
                    />
                ))
            }
            { !loading && data.length == 0 && <Text style={{textAlign: 'center', marginTop: 20}}>No posts yet</Text>}
            { !loading && error && <Text style={{textAlign: 'center', marginTop: 20}}>{errorMessage}</Text>}
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
        </View>
    );

    return (
<<<<<<< HEAD
        <Screen style={styles.container}>
=======
        <Screen testID="profile-screen-container" style={styles.container}>
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
            {isCreator ? (
                <ScrollView 
                    stickyHeaderIndices={[1]}
                    contentContainerStyle={{ flexGrow: 1 }}
                >
                    {renderContent()}
<<<<<<< HEAD
                    {renderPostsHeader()}
=======
                    {isCreator && renderPostsHeader()}
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
                    {isCreator && rendermyFeed()}
                </ScrollView>
            ) : (
                renderContent()
            )}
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