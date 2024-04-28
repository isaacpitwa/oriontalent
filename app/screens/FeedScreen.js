import { useEffect, useState, useRef } from 'react'
import { FlatList, Dimensions, StyleSheet, Button, Text, View } from 'react-native'
import Screen from '../components/Screen'
import Feed from '../components/feed/Feed'
import useApi from '../hooks/useApi'
import feedApi from '../api/feed'
import routes from '../navigation/routes'
import useAuth from '../auth/useAuth'
import FeedSkeleton from '../components/feed/FeedLoader'

function FeedScreen({ navigation }) {
    const { user } = useAuth();
    const { data, error, loading, request: getFeeds } = useApi(feedApi.getFeeds);
    const [refreshing, setRefreshing] = useState(false);
    const [viewableFeed, setViewableFeed] = useState([]);

    const refresh = () => {
        setRefreshing(true);
        getFeeds().then(() => setRefreshing(false));
    }

    useEffect(() => {
        getFeeds();
    }, []);

    const clickAuthor = (author) => {
        navigation.navigate(routes.PROFILEVISIT, { data: author })
    }
    const onViewableItemsChanged = ({ viewableItems, changed }) => {
        setViewableFeed(viewableItems.map(({ item }) => item._id));
    }
    const viewabilityConfigCallbackPairs = useRef([
        { onViewableItemsChanged },
    ]);

    return (
        <>
            <Screen testID='feed-screen'>
                {!loading && <FlatList
                    data={data}
                    keyExtractor={(feed) => feed._id.toString()}
                    renderItem={({ item }) => <Feed
                        avatar={item.author.profileImage ? { uri: item.author.profileImage } : require("../assets/icon.png")}
                        title={item.content}
                        feed_id={item._id}
                        feedImages={item.image_urls}
                        feedVideos={item.video_urls}
                        numOfComments={12}
                        numOfLikes={23}
                        author={item.author}
                        clickOnAuthor={() => clickAuthor(item.author)}
                        isViewable={viewableFeed.includes(item._id)}
                        location={item.location}
                        likes={item.likes}
                        comments={item.comments}
                        createdAt={item.createdAt}
                    />
                    }

                    onRefresh={refresh}
                    refreshing={refreshing}
                    viewabilityConfigCallbackPairs={
                        viewabilityConfigCallbackPairs.current
                    }
                    showsVerticalScrollIndicator={false}
                />}
                {
                    loading && <FeedSkeleton count={2} />
                }
                {
                    error && <View style={styles.errorContainer}>
                        <Text>Couldn't retrieve the feeds.</Text>
                        <Button title="Retry" onPress={() => getFeeds()} />
                    </View>
                }
            </Screen>
        </>
    )
}

const styles = StyleSheet.create({
    errorContainer: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: Dimensions.get('window').height - 150,
        width: Dimensions.get('window').width,
    }
})

export default FeedScreen;