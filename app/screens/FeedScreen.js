import { useEffect, useState } from 'react'
import { FlatList, Dimensions, StyleSheet, Button, Text, View } from 'react-native'
import Screen from '../components/Screen'
import Feed from '../components/feed/Feed'
import useApi from '../hooks/useApi'
import feedApi from '../api/feed'
import routes from '../navigation/routes'
import useAuth from '../auth/useAuth'
import likesHook from '../hooks/handleLikes'
<<<<<<< HEAD

function FeedScreen({navigation}) {
    const { user } = useAuth();
    const {data, error, loading, request: getFeeds} = useApi(feedApi.getFeeds);
=======
import { ActivityIndicator } from 'react-native-paper'
import colours from '../config/colours'
import FeedSkeleton from '../components/feed/FeedLoader'

function FeedScreen({ navigation }) {
    const { user } = useAuth();
    const { data, error, loading, request: getFeeds } = useApi(feedApi.getFeeds);
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
    const [refreshing, setRefreshing] = useState(false);

    const refresh = () => {
        setRefreshing(true);
        getFeeds().then(() => setRefreshing(false));
    }

    useEffect(() => {
        getFeeds();
    }, []);

<<<<<<< HEAD
    const clickAuthor = (author) =>{
        console.log(author)
        navigation.navigate(routes.PROFILEVISIT, {data :author})
    }

    return(
=======
    const clickAuthor = (author) => {
        navigation.navigate(routes.PROFILEVISIT, { data: author })
    }

    return (
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
        <>
            <Screen testID='feed-screen'>
                {!loading && <FlatList
                    data={data}
                    keyExtractor={(feed) => feed._id.toString()}
<<<<<<< HEAD
                    renderItem={({item}) =>  <Feed 
                            avatar={item.author.profileImage ? {uri: item.author.profileImage} : require("../assets/icon.png")}
                            title={item.content} 
                            feed_id={item._id}
                            feedImages={item.image_urls}
                            numOfComments={12}
                            numOfLikes={23}
                            author={item.author}
                            clickOnAuthor={() => clickAuthor(item.author)}
                        />
=======
                    renderItem={({ item }) => <Feed
                        avatar={item.author.profileImage ? { uri: item.author.profileImage } : require("../assets/icon.png")}
                        title={item.content}
                        feed_id={item._id}
                        feedImages={item.image_urls}
                        numOfComments={12}
                        numOfLikes={23}
                        author={item.author}
                        clickOnAuthor={() => clickAuthor(item.author)}
                    />
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
                    }

                    onRefresh={refresh}
                    refreshing={refreshing}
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