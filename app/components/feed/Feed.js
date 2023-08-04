import { Image, View, StyleSheet, TouchableHighlight } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons';

import ImageCarousel from './ImageCarousel';
import AppText from '../AppText'
import colours from '../../config/colours';

import Carousel from '../../screens/testScreen';
import Slider from './carousel/Slider';

function Feed({avatar, title, feedImages, numOfLikes, numOfComments, handleContentPress}){
    return(
        <View style={styles.container}>
            {avatar && <Image style={styles.image} source={avatar} />}
            <View style={styles.detailsContainer}>
                <AppText style={styles.title}>{title}</AppText>
                { feedImages.length == 1 &&
                        <Image style={styles.feedImage} source={{uri: feedImages[0]}}/>
                }

                { feedImages.length > 1 && 
                    <Slider images={feedImages}/>
                    // <Carousel images={feedImages}/>
                    // <Image style={styles.feedImage} source={{uri: feedImages[0]}}/>
                }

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
                <AppText style={styles.authorName}>aaaaa</AppText>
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
    container :{
        alignItems: "flex-start",
        flexDirection: "row",
        padding: 15, 
        // backgroundColor: "grey",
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
        height : 200,
        width: "100%",
        borderRadius: 20,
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