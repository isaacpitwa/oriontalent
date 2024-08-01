import { useEffect, useCallback, useState, useContext } from "react";
import { StyleSheet, View, Text, ScrollView, FlatList, Dimensions } from 'react-native'
import { ActivityIndicator, Avatar, Button, Chip } from 'react-native-paper'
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
import authStorage from "../auth/storage";
import FeedSkeleton from "../components/feed/FeekSkeleton";
import UserAvatar from "../components/user/UserAvatar";
import { useIsFocused } from "@react-navigation/native";
import { Ionicons,FontAwesome } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { formatProfileNumbers } from "../util/util";
import moment from 'moment';


const {width} = Dimensions.get('screen')
const ProfileScreen = ({ navigation }) => {
    const { user } = useAuth();
    const { data, error, loading, request: getMyposts, errorMessage } = useApi(() => meApi.getMyposts(user.user));
    const { isCreator, setCreatorStatus } = useContext(AuthContext);
    const { lastLogin, fullname, location, username, skill_categories, user: email } = user;
    const [isSwitchOn, setIsSwitchOn] = useState(isCreator);
    const isfocused = useIsFocused()

    const goToSettings = () => {
        navigation.navigate(routes.SETTINGSSCREEN);
    }

    const onToggleSwitch = async () => {
        setIsSwitchOn(!isSwitchOn);
        setCreatorStatus(!isSwitchOn);
        await authStorage.setIsCreator(!isSwitchOn);
        // Update User to become Creator on Backend
        await meApi.toogleIsCreator();
        if (!isSwitchOn) {
            getMyposts().catch(error => console.error('Error:', error));
        }
    }

    useEffect(() => {
        if (isCreator && isSwitchOn) {
            getMyposts().catch(error => console.error('Error:', error));
        }
    }, []);

    useEffect(() => { }, [isfocused]);

    const renderPostsHeader = () => (
        <View key={2} style={{ backgroundColor: colours.backgroundShade, zIndex: 1 }} >
            <Text style={{ fontSize: 20, fontWeight: 'bold', padding: 10 }}>Posts</Text>
        </View>
    );

    const renderContent = () => (
        <View key={1}>
            {/* <View style={styles.topRow}>
                <View style={styles.settings}>
                    <IconButton
                        icon="cog-outline"
                        size={20}
                        onPress={goToSettings}
                    />
                </View>
            </View> */}

            <View style={{
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                marginTop:16,
            }}>
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingHorizontal: 10,
                }}>
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        flex: 1,
                    }}>
                        <View style={{
                            borderWidth: 1,
                            borderRadius: 50,
                            borderColor: colours.primaryColour
                        }}><UserAvatar size={70} /></View>
                        <View style={{
                            marginLeft: 8
                        }} >
                            <Text style={styles.name}>{fullname}</Text>
                            <Text style={styles.username}>@{username ?? 'username'}</Text>
                        </View>
                    </View>

                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center'
                    }}>
                   
                        {/* <IconButton
                            icon={() => <Ionicons name="notifications-outline" size={21} color="black" />}
                            size={16}
                            onPress={() => navigation.navigate(routes.EDITPROFILE)}
                            style={{
                                borderWidth: 1,
                                borderColor: 'gray',
                            }}
                        /> */}
                        <Button
                            buttonColor={colours.primaryColour}
                            icon={() => <Ionicons name="cog-outline" size={20} color="white" />}
                            contentStyle={{
                                paddingVertical: 0,
                                paddingHorizontal: 4,
                            }}
                            textColor="white"
                            onPress={goToSettings}
                        >Settings</Button>
                    </View>
                </View>
                <View style={{ flexDirection: "row", marginHorizontal: 10, marginVertical: 2, }}>
                    {
                        skill_categories.map((item, index) => (
                            <View key={item} style={styles.locationChip}>
                                <CategoryItem item={item} />
                            </View>
                        ))
                    }
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 10, marginVertical: 2, }}>
                    <Entypo name="location-pin" size={18} color="black" />
                    <Text>{location}</Text>
                    <FontAwesome name="calendar" size={14} color="gray"  style={{ marginLeft:8}}/>
                    <Text style={{marginLeft:4}}>Joined {moment(data.createdAt).format('MMMM YYYY')}</Text>
                </View>

                {/* <View style={styles.toggleSwitch}>
                    <Switch value={isSwitchOn} onValueChange={onToggleSwitch} />
                    {
                        isSwitchOn ? <Chip style={styles.label}>Creator</Chip> : <Chip style={styles.label}>Follower</Chip>
                    }
                </View> */}
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    width: width-30,
                    margin: 10,
                    marginVertical:8
                }}>
                    <View>
                        <Text style={styles.numberCount}>{formatProfileNumbers(270)}</Text>
                        <Text style={styles.numberLabel}>Posts</Text>
                    </View>
                    <View>
                        <Text style={styles.numberCount}>{formatProfileNumbers(123456)}</Text>
                        <Text style={styles.numberLabel}>Followers</Text>

                    </View>
                    <View>
                        <Text style={styles.numberCount}>{formatProfileNumbers(670)}</Text>
                        <Text style={styles.numberLabel}>Following</Text>
                    </View>
                    <View>
                        <Text style={styles.numberCount}>{formatProfileNumbers(3765686)}</Text>
                        <Text style={styles.numberLabel}>Likes</Text>
                    </View>
                </View>
                <View style={styles.streak}>
                    <Chip mode="filled"
                        style={{
                            borderRadius: 30,
                        }}
                        icon="flash">
                       Sparks : 80
                    </Chip>
                </View>
            </View>
        </View>
    );

    const rendermyFeed = () => (
        <View key={3}>
            {
                loading && <FeedSkeleton />
            }
            {
                !loading && data.length > 0 &&
                data.map((item, index) => (
                    <Feed
                        key={item._id}
                        avatar={item.author.profileImage ? { uri: item.author.profileImage } : require("../assets/icon.png")}
                        title={item.content}
                        feed_id={item._id}
                        feedImages={item.image_urls}
                        feedVideos={item.video_urls}
                        numOfComments={12}
                        numOfLikes={23}
                        author={item.author}
                        clickOnAuthor={() => { return null }}
                        location={item.location}
                        likes={item.likes}
                        comments={item.comments}
                        createdAt={item.createdAt}
                    />
                ))
            }
            {!loading && data.length == 0 && <Text style={{ textAlign: 'center', marginTop: 20 }}>No posts yet</Text>}
            {!loading && error && <Text style={{ textAlign: 'center', marginTop: 20 }}>{errorMessage}</Text>}
        </View>
    );

    return (
        <Screen testID="profile-screen-container" style={styles.container}>
            {isCreator ? (
                <ScrollView
                    stickyHeaderIndices={[1]}
                    contentContainerStyle={{ flexGrow: 1 }}
                >
                    {renderContent()}
                    {renderPostsHeader()}
                    {rendermyFeed()}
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
    topRow: {
        // height: "5%",
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        alignItems: "center",
    },
    toggleSwitch: {
        flexDirection: "row",
        flexDirection: "row-reverse",
        alignItems: "center",
    },
    infoSection: {
        marginTop: 10,
        flexDirection: "column",
    },
    profileSection: {
        flexDirection: "row",
        height: "20%",
    },
    name: {
        marginLeft: 4,
        fontWeight: '600',
        fontSize: 16,

    },
    username: {
        marginLeft: 4,
        fontWeight: '400',
        fontSize: 14,
        color: "gray",
        marginTop: 2,
    },
    leftSection: {
        flex: 1,
        maxWidth: "40%",
        padding: 10,
    },
    label: {
        borderRadius: 30,
        marginLeft: 10,
        marginRight: 10,
    },
    rightSection: {
        flexDirection: "row"
    },
    settings: {
        flexDirection: "row",
    },
    mediaSection: {
        flex: 1,
        flexDirection: "column"

    },
    locationChip: {
        margin: 2,
    },
    content: {
        flex: 1,
    },
    numberLabel: {
        fontSize: 14,
        color: 'gray',
    },
    numberCount: {
        textAlign: 'center',
        fontSize: 16,
        fontWeight: 'bold'
    },
    streak: {
        flexDirection: 'row',
        alignItems: 'center',
        margin: 10,
        width: width,
        justifyContent: 'center'
    },
});

export default ProfileScreen;