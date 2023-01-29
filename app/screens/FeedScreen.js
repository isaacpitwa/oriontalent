
import Screen from '../components/Screen'
import Feed from '../components/feed/Feed'

function FeedScreen(){
    const press = () => {
        console.log("press")
    }
    return(
        <>
            <Screen>
                <Feed 
                    avatar={require('../assets/icon.png')} 
                    title={"Some text to be rendered"} 
                    feedImage={require('../assets/icon.png')}
                    numOfComments={12}
                    numOfLikes={23}
                    handleContentPress={press}
                />
                <Feed 
                    avatar={require('../assets/icon.png')} 
                    title={"Some text to be rendered example text pading filling"} 
                    // feedImage={require('../assets/icon.png')}
                    numOfComments={12}
                    numOfLikes={23}
                    handleContentPress={press}
                />
            </Screen>
        </>
    )
}

export default FeedScreen;