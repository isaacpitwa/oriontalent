import { useState, useEffect } from 'react'
import { Image, View, StyleSheet, TouchableHighlight } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons';
import useAuth from '../../auth/useAuth'
import likeApi from '../../api/likes'
import AppText from '../AppText'
import colours from '../../config/colours';
import ImageCarousel from './carousel/ImageCarousel'
import CommentsSectionModal from '../comments/CommentsSection';
import AppImage from './carousel/couraselImage';


function Feed({ feed_id, avatar, author, title, feedImages, clickOnAuthor, isProfile=false }) {
    const { user } = useAuth();
    const [liked, setLiked] = useState(false);
    const [isImageLoading, setIsImageLoading] = useState(true);


    const [commentModalVisible, setCommentModalVisible] = useState(false);

    useEffect(() => {
        const getLike = async () => {
            try {
                const response = await likeApi.getLikes(author._id, feed_id, user._id);
                setLiked(response.data.liked);

            } catch (error) {
                console.error("Error fetching like status", error);
            }
        }

        if (user._id) {  // Check if the user is logged in
            getLike();
        }

    }, [author._id, feed_id, user._id]); 


    const likePressed = async () => {

        if(!liked){
            setLiked(true);
        }

        if(liked){
            setLiked(false);
        }

        let res = await likeApi.likeAction(author._id, feed_id, user._id);

        if(!res.ok){
            setLiked(false);
        }
        
    }
    
    return(
        <View role="feed-item" style={styles.container} >
            <View style={styles.topSection}>
                { !isProfile && avatar &&
                    <TouchableHighlight
                        style={styles.touchableHighlight}
                        onPress={clickOnAuthor}
                        activeOpacity={0.6}
                        underlayColor="transparent"
                    >
                    <AppImage 
                            isProfile={true}
                            uri={avatar.uri}
                        />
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
                {feedImages.length == 1 &&
                    <Image style={styles.feedImage}
                        source={{ uri: feedImages[0] }}
                        onLoadStart={() => setIsImageLoading(true)}
                        onLoadEnd={() => setIsImageLoading(false)} />
                }
                {feedImages.length == 1 && isImageLoading && <View style={styles.FeedImageskeleton} />}

                {feedImages.length > 1 &&
                    <ImageCarousel images={feedImages} />
                }
            </View>
            <View style={styles.bottomSection} >
                <View style={styles.endorse}>
                    <View style={styles.endorseSection}>
                        <MaterialCommunityIcons name={liked ? "hexagram" : "hexagram-outline"} size={25} color={colours.primaryColour} style={styles.endorseIcon} onPress={likePressed} />
                    </View>
                    <View style={styles.endorseSection}>
                        <MaterialCommunityIcons name="chat-outline" size={25} color={colours.primaryColour} style={styles.endorseIcon} onPress={() => setCommentModalVisible(!commentModalVisible)} />
                    </View>
                <View style={styles.endorseSection}>
                    <MaterialCommunityIcons name="chat-outline" size={25} color={colours.primaryColour} style={styles.endorseIcon} onPress={() => setCommentModalVisible(!commentModalVisible)}/>
                </View>
                </View>
                <View style={styles.author}>
                    <AppText style={styles.authorName}>posted by @{author.fullname}</AppText>
                </View>
                <View style={styles.author}>
                    <AppText style={styles.authorName}>posted by @{author.fullname}</AppText>
                </View>
            </View>
            <CommentsSectionModal
                visible={commentModalVisible}
                onRequestClose={() => setCommentModalVisible(!commentModalVisible)}
                modalClose={() => setCommentModalVisible(!commentModalVisible)}
                selectedPostId={feed_id}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    author: {
        flex: 1,
        alignItems: "flex-end",
        flexDirection: "row"
    },
    authorName: {
        fontSize: 10
    },
    container: {
        borderBottomColor: colours.black,
    },
    topSection: {
        alignItems: "flex-start",
        flexDirection: "row",
        padding: 15,
        // backgroundColor: "grey",
    },
    middleSection: {
        // margin: 10,
    },
    bottomSection: {
        flex: 1,
        margin: 10
    },
    detailsContainer: {
        flex: 1,
        marginLeft: 10,
        justifyContent: "center"
    },
    endorse: {
        alignItems: "flex-start",
        flexDirection: "row",
        marginTop: 5,
        marginBottom: 5
    },
    endorseSection: {
        flexDirection: "row",
        alignItems: "center",
        marginRight: 20
    },
    counts: {
        fontSize: 15,
        color: colours.primaryColour
    },
    endorseIcon: {
        marginRight: 5
    },
    commentSection: {
        flexDirection: "row",
        alignItems: "center"
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 30
    },
    feedImage: {
        height: 300,
        width: "100%",
    },
    commentIcon: {

    },
    title: {
        fontWeight: "100",
        color: colours.black,
        marginTop: 5,
        marginBottom: 5
    },
    touchableHighlight: {
        botderRadius: 30,
    },
    FeedImageskeleton: {
        height: 300,
        width: '100%',
        backgroundColor: '#E1E9EE',
        position: 'absolute',
        zIndex: 1,
    },
})

export default Feed;