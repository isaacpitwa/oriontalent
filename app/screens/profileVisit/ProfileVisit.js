import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, ScrollView } from 'react-native';
import { Avatar, Chip, Button, ActivityIndicator } from 'react-native-paper'
import CategoryItem from "../../components/CategoryItem";
import followLabel from '../../util/follows';
import useAuth from '../../auth/useAuth';
import useGetfollows from '../../hooks/useGetfollows';
import followApi from '../../api/follows';
import Screen from '../../components/Screen';
import useApi from '../../hooks/useApi';
import util from '../../util/util'
import feedsApi from '../../api/feed';
import Post from '../../components/feed/Post';
import routes from '../../navigation/routes';

import colours from '../../config/colours';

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
                contentContainerStyle={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }} >
                <Avatar.Image testID="profile-visit-avatar" size={90} source={{ uri: data.profileImage }} />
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
                <View style={{ flexDirection: "row", margin: 8 }}>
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
})


export default ProfileVisit;