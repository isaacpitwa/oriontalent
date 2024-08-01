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
import { Ionicons } from '@expo/vector-icons';
import AntDesign from '@expo/vector-icons/AntDesign';


import colours from '../../config/colours';
import UserAvatar from '../../components/user/UserAvatar';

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
        <Screen testID="profile-visit-container" style={styles.container}>
            <ScrollView
                stickyHeaderIndices={[7]}
                contentContainerStyle={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }} >
                <Avatar.Image testID="profile-visit-avatar" size={90} source={{ uri: data.profileImage }} />
                <View style={styles.details}>
                    <Text style={styles.name}>@{data.username}</Text>
                </View>
                <View style={styles.streak}>
                    <Chip mode="filled"
                        style={{
                            borderRadius: 30,
                        }}
                        icon="flash">
                        Orion Streak : 80
                    </Chip>
                </View>
                <View style={{ flexDirection: "row", margin: 8 }}>
                    {
                        data.skill_categories.map((item, index) => (
                            <View key={item} style={styles.locationChip}>
                                <CategoryItem item={item} />
                            </View>
                        ))
                    }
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
                <View style={{
                    width: width - 20,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap:8,
                    marginVertical:4
                }}>
                    {
                        util.isSameObjId(user._id, data._id) ? null :
                            <Button
                                buttonColor={colours.primaryColour}
                                icon={() => <Ionicons name="add" size={18} color="white" />}
                                contentStyle={{
                                    paddingVertical: 0,
                                    paddingHorizontal: 4,
                                }}
                                textColor="white"
                                style={{
                                    borderRadius: 8
                                }}
                            >{
                                    isFollowed ? followLabel.UNFOLLOW : followLabel.FOLLOW
                                }</Button>
                        /* <Button
                            mode="elevated"
                            onPress={handleFollowPress}
                            buttonColor={isFollowed ? colours.backgroundShade : colours.purpleShade}
                        >
                            {
                                isFollowed ? followLabel.UNFOLLOW : followLabel.FOLLOW
                            }
                        </Button> */
                    }
                    <Button
                        buttonColor={colours.purpleShade}
                        icon={() => <AntDesign name="message1" size={18} color="black" />}
                        contentStyle={{
                            paddingVertical: 0,
                            paddingHorizontal: 4,
                        }}
                        textColor="black"
                        style={{
                            borderRadius: 8
                        }}
                    >Message</Button>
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
                        {[1, 2, 3, 4, 5, 6].map(() => <View style={styles.skeleton} />)}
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
        </Screen>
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
        margin: 10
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
    }
})


export default ProfileVisit;