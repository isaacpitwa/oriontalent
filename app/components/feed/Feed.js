import { useState, useEffect, memo } from 'react'
import { Image, View, StyleSheet, TouchableHighlight, Pressable, TouchableOpacity } from 'react-native'
import { MaterialCommunityIcons, Octicons, FontAwesome, AntDesign } from '@expo/vector-icons';
import useAuth from '../../auth/useAuth'
import likeApi from '../../api/likes'
import AppText from '../AppText'
import colours from '../../config/colours';
import CommentsSectionModal from '../comments/CommentsSection';
import AppImage from './carousel/CarouselImage';
import MediaRender from './MediaRender';
import moment from 'moment';
import OrionStar from '../../assets/svg/OrionStar'
import OrionStarFilled from '../../assets/svg/OrionStarFilled'
import { useNavigation } from '@react-navigation/native';
import routes from '../../navigation/routes';
import { navigationRef } from '../../navigation/rootnavigation';
import TruncatedText from '../TruncatedText';


function Feed({ feed_id, avatar, author, title, feedImages, feedVideos, clickOnAuthor, isProfile = false, isViewable, location, likes, comments = [], createdAt, raw }) {
    const { user } = useAuth();
    const [liked, setLiked] = useState(false);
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

        if (!liked) {
            setLiked(true);
        }

        if (liked) {
            setLiked(false);
        }

        let res = await likeApi.likeAction(author._id, feed_id, user._id);

        if (!res.ok) {
            setLiked(false);
        }

    }
    const handleFeedPress = () => {

        navigationRef.current.navigate(routes.POSTDETAILS_PROFILEVISIT, { data: { author: author, post: raw } })
    }
    return (
        <View role="feed-item" style={styles.container} >
            <Pressable style={styles.topSection}
                onPress={handleFeedPress}>
                {!isProfile && avatar &&
                    <TouchableOpacity
                        style={styles.touchableHighlight}
                        onPress={clickOnAuthor}
                        activeOpacity={0.6}
                        underlayColor="transparent"
                    >
                        <AppImage
                            isProfile={true}
                            uri={avatar.uri}
                        />
                    </TouchableOpacity>

                }
                <View style={styles.detailsContainer}>
                    <AppText style={styles.authorName}>{author.fullname}</AppText>
                    <AppText style={styles.authorLocation}>{location}</AppText>
                </View>
                <AppText style={{
                    fontSize: 14,
                    color: 'gray',
                    fontWeight: '400'
                }}>{moment().diff(moment(createdAt), 'days') > 7
                    ? moment(createdAt).format('DD/MMM/YYYY')
                    : moment(createdAt).fromNow()}</AppText>
            </Pressable>

            {/* 
                TODO:
                - Following section needs to be moved to a new location callled MediaRender.
                - MediaRender should decide what to render based on the type of media and how many media items there are.
            */}
            <View style={styles.middleSection}>
                <MediaRender feedImages={feedImages} feedVideos={feedVideos} isViewable={isViewable} />
            </View>
            <TruncatedText style={styles.title} text={title} expandable={true}/>
            <View style={styles.bottomSection} >
                <View style={styles.endorse}>
                    <View style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                    }}>
                        <View style={styles.endorseSection}>
                            {/* <AntDesign name={liked ? "star" : "staro"} size={25} color={'#1492FC'} style={styles.endorseIcon} onPress={likePressed} /> */}
                            <TouchableOpacity onPress={likePressed}>
                                {liked ? <OrionStarFilled color='#1492FC' size={24} /> : <OrionStar color='#1492FC' size={24} />}
                            </TouchableOpacity>
                        </View>
                        <View style={styles.endorseSection}>
                            <TouchableOpacity onPress={() => setCommentModalVisible(!commentModalVisible)} underlayColor={colours.purpleShade} style={{borderRadius:20}}>
                                <MaterialCommunityIcons name="comment-processing-outline" size={25} color={'#1492FC'} style={styles.endorseIcon} />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 16
                    }}>
                        <View style={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 4,
                        }}>
                            <AppText style={styles.counts}>{likes.length}</AppText>
                            <AppText style={{ fontSize: 14, color: 'gray', fontWeight: '400' }}>Stars</AppText>
                        </View>
                        <View style={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 4
                        }}>
                            <AppText style={styles.counts}>{comments.length}</AppText>
                            <AppText style={{ fontSize: 14, color: 'gray', fontWeight: '400' }}>Comments</AppText>
                        </View>

                    </View>
                </View>
                {/* <View style={styles.author}>
                    <AppText style={styles.authorName}>posted by @{author.fullname}</AppText>
                </View> */}
            </View>
            <CommentsSectionModal
                visible={commentModalVisible}
                onRequestClose={() => setCommentModalVisible(!commentModalVisible)}
                modalClose={() => setCommentModalVisible(!commentModalVisible)}
                selectedPostId={feed_id}
                author={author}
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
        fontSize: 16,
        fontWeight: '600'
    },
    authorLocation: {
        fontSize: 14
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
        height: 440,
    },
    bottomSection: {
        flex: 1,
        margin: 10,
        marginTop: 0,
    },
    detailsContainer: {
        flex: 1,
        marginLeft: 10,
        justifyContent: "center"
    },
    endorse: {
        alignItems: "flex-start",
        flexDirection: "row",
        marginTop: 10,
        marginBottom: 10,
        width: '100%',
        justifyContent: 'space-between'
    },
    endorseSection: {
        flexDirection: "row",
        alignItems: "center",
        marginRight: 16,
        gap: 4
    },
    counts: {
        fontSize: 15,
        color: colours.black,
        fontWeight: '600'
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
        margin: 5,
        marginBottom: 0,
        fontSize: 16,
        margin: 10,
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

export default memo(Feed, (prevProps, nextProps) => prevProps.isViewable === nextProps.isViewable);