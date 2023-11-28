import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Avatar, Chip, Button } from 'react-native-paper'
import CategoryItem from "../components/CategoryItem";
import followLabel from '../util/follows';
import useAuth from '../auth/useAuth';
import useGetfollows from '../hooks/useGetfollows';
import followApi from '../api/follows';
import Screen from '../components/Screen';
import useApi from '../hooks/useApi';
import util from '../util/util'
import feedsApi from '../api/feed';
import Feed from '../components/feed/Feed';

import colours from '../config/colours';

function ProfileVisit({ route }) {
    const { data } = route.params; //Following
    const { user } = useAuth(); //Follower
    const followStatus = useGetfollows(user._id, data._id);
    const { isFollowing } = followStatus;

    const [isFollowed, setIsFollowed] = useState(isFollowing);
    const { data: posts, error, loading, request: getUserPosts } = useApi(() => feedsApi.getUserPosts(data.email));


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

    return (
        <Screen style={styles.container}>
            <View style={styles.firstSection} >
                <Avatar.Image size={90} source={{ uri: data.profileImage }} />
                <View style={styles.details}>
                    <Text style={styles.name}>{data.fullname}</Text>
                </View>
                <View style={styles.location}>
                    <Chip mode="outlined"
                        style={{
                            borderRadius: 30
                        }}
                        icon="map-marker">
                        {data.location}
                    </Chip>
                </View>
                <View style={{ flexDirection: "row", margin: 10 }}>
                    {
                        data.skill_categories.map((item, index) => (
                            <View key={item} style={styles.locationChip}>
                                <CategoryItem item={item} />
                            </View>
                        ))
                    }
                </View>
                <View style={styles.streak}>
                    <Chip mode="filled"
                        style={{
                            borderRadius: 30
                        }}
                        icon="flash">
                        Orion Streak : 0
                    </Chip>
                </View>
                {
                    util.isSameObjId(user._id, data._id) ? null :
                        <Button
                            mode="elevated"
                            onPress={handleFollowPress}
                            buttonColor={isFollowed ? colours.backgroundShade : colours.purpleShade}
                        >
                            {
                                isFollowed ? followLabel.UNFOLLOW : followLabel.FOLLOW
                            }
                        </Button>
                }

                {
                    loading && <Text>Loading...</Text>
                }
                {
                    error && <Text>Could not load posts</Text>
                }
                {
                    !loading && posts &&
                    <FlatList
                        data={posts}
                        numColumns={3}
                        renderItem={({ item }) => <Feed
                            key={item._id}
                            avatar={item.author.profileImage ? { uri: item.author.profileImage } : require("../assets/icon.png")}
                            title={item.content}
                            feed_id={item._id}
                            feedImages={item.image_urls}
                            numOfComments={12}
                            numOfLikes={23}
                            author={item.author}
                            clickOnAuthor={console.log("clicked")}
                        />}
                    />
                }

            </View>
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
        margin: 20
    },
    name: {
        margin: 4,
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
        margin: 10
    }
})


export default ProfileVisit;