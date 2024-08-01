import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, ScrollView } from 'react-native';
import { Avatar, Chip, Button, IconButton } from 'react-native-paper'
import CategoryItem from "../../components/CategoryItem";
import followLabel from '../../util/follows';
import useAuth from '../../auth/useAuth';
import useGetfollows from '../../hooks/useGetfollows';
import followApi from '../../api/follows';
import Screen from '../../components/Screen';
import useApi from '../../hooks/useApi';
import util, { formatProfileNumbers } from '../../util/util'
import feedsApi from '../../api/feed';
import Post from '../../components/feed/Post';
import routes from '../../navigation/routes';
import { Entypo, Ionicons, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';

import colours from '../../config/colours';
import UserAvatar from '../../components/user/UserAvatar';
import FollowButon from '../../components/user/FollowButon';
import moment from 'moment';


const { width } = Dimensions.get('window');

function ProfileVisit({ route, navigation }) {
    const { data } = route.params; //Following
    const { user } = useAuth(); //Follower
    const followStatus = useGetfollows(user._id, data._id);
    const { isFollowing } = followStatus;

    const [isFollowed, setIsFollowed] = useState(isFollowing);
    const { data: posts, error, loading, errorMessage, request: getUserPosts } = useApi(() => feedsApi.getUserPosts(data.email));

    const handleFollowPress = async () => {

        if (isFollowed) {
            // Unfollow
            await followApi.followAction(user._id, data._id, followLabel.UNFOLLOW);
            setIsFollowed(false);
        } else {
            // Follow
            await followApi.followAction(user._id, data._id, followLabel.FOLLOW);
            setIsFollowed(true);
        }
    }

    useEffect(() => {
        setIsFollowed(isFollowing);
        getUserPosts(data.email);
    }, [isFollowing]);

    const clickPost = (post) => {
        navigation.navigate(routes.POSTDETAILS_PROFILEVISIT, { data: { author: data, post } })
    }
    return (
            <ScrollView
                stickyHeaderIndices={[7]}
                contentContainerStyle={{ flex: 1, display: 'flex', flexDirection: 'column', paddingTop:16 }} 
                testID="profile-visit-container">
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
                        }}><Avatar.Image testID="profile-visit-avatar" size={90} source={{ uri: data.profileImage }} /></View>
                        <View style={{
                            marginLeft: 8
                        }} >
                            <Text style={styles.name}>{data.fullname}</Text>
                            <Text style={styles.username}>@{data.username.split('@')[0] ?? 'username'}</Text>
                        </View>
                    </View>

                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center'
                    }}>
                        {/* TODO: Uncomment when doing Chat Feature Implementation */}
                        {/* <IconButton
                            icon={() => <MaterialCommunityIcons  name="comment-processing-outline" size={21} color='black' />}
                            size={21}
                            onPress={() => console.log("Message Profile")}
                            containerColor={colours.purpleShade}
                            style={{
                                borderWidth: 1,
                                borderColor: colours.purpleShade,
                            }}
                        /> */}
                       <FollowButon profile={data}/>
                    </View>
                </View>
                <View style={{ flexDirection: "row", marginHorizontal: 10, marginVertical: 2, justifyContent: 'flex-start' }}>
                    {
                        data.skill_categories.map((item, index) => (
                            <View key={item} style={styles.locationChip}>
                                <CategoryItem item={item} />
                            </View>
                        ))
                    }
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', marginHorizontal: 10, marginVertical: 2, }}>
                    <Entypo name="location-pin" size={18} color="gray" />
                    <Text>{data.location}</Text>
                    <FontAwesome name="calendar" size={14} color="gray"  style={{ marginLeft:8}}/>
                    <Text style={{marginLeft:4}}>Joined {moment(data.createdAt).format('MMMM YYYY')}</Text>

                    {/* <Chip mode="filled"
                        style={{
                            borderRadius: 30,
                            marginLeft:4,
                        }}
                        icon="flash">
                       Sparks : 80
                    </Chip> */}
                </View>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    width: width - 30,
                    margin: 10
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
               
                {
                    loading && <View
                        style={{
                            display: 'flex',
                            flexDirection: 'row',
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginTop: 10,
                            marginBottom: 10,
                        }}>
                        {Array(12).fill().map(() => <View style={styles.skeleton} />)}
                    </View>
                }
                {
                    error && <Text style={styles.error}>{errorMessage}</Text>
                }
                {
                    !error && posts &&
                    <FlatList
                        data={posts}
                        numColumns={3}
                        renderItem={({ item }) => <Post feed={item} postsCount={posts.length} onPress={() => { clickPost(item) }} />}
                        style={styles.postsList}
                        keyExtractor={(item) => item._id}
                    />
                }
                {
                    !loading && posts && posts.length == 0 && <Text>No posts to show</Text>
                }

            </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {

    },
    firstSection: {
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
    },
    details: {
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        margin: 10
    },
    name: {
        margin: 2,
    },
    streak: {
        flexDirection: 'row',
        alignItems: 'center',
        margin: 10,
        width: width,
        justifyContent: 'center'
    },
    locationChip: {
        margin: 2,
    },
    location: {
        flexDirection: 'row',
        alignItems: 'center',
        margin: 8,
        marginBottom: 4,
        marginTop: 4
    },
    postsList: {
        marginTop: 10,
        marginBottom: 10,
    },
    error: {
        color: colours.danger,
        fontSize: 15,
        textAlign: "center",
    },
    skeleton: {
        height: 140,
        width: '32%',
        backgroundColor: '#E1E9EE',
        margin: 2,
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
})


export default ProfileVisit;