import { Image, View, StyleSheet, TouchableHighlight } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons';

// import ImageCarousel from './ImageCarousel';
import AppText from '../AppText'
import colours from '../../config/colours';
import ImageCarousel from './carousel/ImageCarousel'

function Feed({avatar, author ,title, feedImages, numOfLikes, numOfComments, handleContentPress, clickOnAuthor}){
    return(
        <View style={styles.container}>
            <View style={styles.topSection}>
                {avatar &&
                    <TouchableHighlight 
                        style={styles.touchableHighlight} 
                        onPress={clickOnAuthor}
                        activeOpacity={0.6}
                        underlayColor="transparent"    
                    >
                        <Image style={styles.image} source={avatar} />
                    </TouchableHighlight>
                     
                }
                <View style={styles.detailsContainer}>
                    <AppText style={styles.title}>{title}</AppText>
                </View>
            </View>

            {/* 
                TODO:
                - Following section needs to be moved to a new location callled MediaRender.
                - MediaRender should decide what to render based on the type of media and how many media items there are.
            */}
            <View style={styles.middleSection}>
                { feedImages.length == 1 &&
                    <Image style={styles.feedImage} source={{uri: feedImages[0]}}/>
                }

                { feedImages.length > 1 && 
                    <ImageCarousel images={feedImages}/>
                }
            </View>
            <View style={styles.bottomSection} >
                <View style={styles.endorse}>
                    <View style={styles.endorseSection}>
                        <MaterialCommunityIcons name="hexagram-outline" size={25} color={colours.primaryColour} style={styles.endorseIcon} onPress={handleContentPress}/>
                        <AppText style={styles.counts}>{numOfLikes}</AppText>
                    </View>
                <View style={styles.endorseSection}>
                    <MaterialCommunityIcons name="chat-outline" size={25} color={colours.primaryColour} style={styles.endorseIcon} onPress={() => console.log("comments show")}/>
                    <AppText style={styles.counts}>{numOfComments}</AppText>
                </View>
                </View>
                <View style={styles.author}>
                    <AppText style={styles.authorName}>posted by @{author}</AppText>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    author:{
        flex: 1,
        alignItems:"flex-end",
        flexDirection: "row"
    },
    authorName:{
        fontSize: 10
    },
    container:{
        borderBottomColor: colours.black,
    },
    topSection :{
        alignItems: "flex-start",
        flexDirection: "row",
        padding: 15, 
        // backgroundColor: "grey",
    },
    middleSection:{
        // margin: 10,
    },
    bottomSection:{
        flex: 1,
        margin: 10
    },
    detailsContainer:{
        flex: 1,
        marginLeft: 10 ,
        justifyContent: "center"
    },
    endorse:{
        alignItems: "flex-start",
        flexDirection: "row",
        marginTop: 5,
        marginBottom: 5
    },
    endorseSection :{
        flexDirection: "row",
        alignItems: "center",
        marginRight: 20
    },
    counts:{
        fontSize: 15,
        color: colours.primaryColour
    },
    endorseIcon:{
        marginRight: 5
    },
    commentSection:{
        flexDirection: "row",
        alignItems: "center"
    },
    image :{
        width: 60,
        height : 60,
        borderRadius: 30
    },
    feedImage :{
        height : 300,
        width: "100%",
    },
    commentIcon:{

    },
    title:{
        fontWeight: "100",
        color: colours.black,
        marginTop: 5,
        marginBottom: 5
    }, 
    touchableHighlight :{
        botderRadius: 30,
    }
})

export default Feed;