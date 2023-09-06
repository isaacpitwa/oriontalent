import { useEffect, useState } from 'react'
import { FlatList } from 'react-native'
import Screen from '../components/Screen'
import Feed from '../components/feed/Feed'
import useApi from '../hooks/useApi'
import feedApi from '../api/feed'
import routes from '../navigation/routes'

function FeedScreen({navigation}){
    const {data, error, loading, request: getFeeds} = useApi(feedApi.getFeeds);
    const [refreshing, setRefreshing] = useState(false);

    const refresh = () => {
        setRefreshing(true);
        getFeeds().then(() => setRefreshing(false));
    }

    useEffect(() => {
        getFeeds();
    }, []);

    const clickAuthor = (author) =>{
        console.log(author)
        navigation.navigate(routes.PROFILEVISIT, {data :author})
    }

    const press = () => {
        console.log("press")
    }
    return(
        <>
            <Screen>
                <FlatList
                    data={data}
                    keyExtractor={(feed) => feed._id.toString()}
                    renderItem={({item}) =>  <Feed 
                            avatar={item.author.profileImage ? {uri: item.author.profileImage} : require("../assets/icon.png")}
                            title={item.content} 
                            feedImages={item.image_urls}
                            numOfComments={12}
                            numOfLikes={23}
                            handleContentPress={press}
                            author={item.author.fullname}
                            clickOnAuthor={() => clickAuthor(item.author)}
                        />
                    }

                    onRefresh={refresh}
                    refreshing={refreshing}
                />
            </Screen>
        </>
    )
}

export default FeedScreen;