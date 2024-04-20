import { useEffect, useState } from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import * as VideoThumbnails from 'expo-video-thumbnails';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';


function Post({ feed, onPress, postsCount }) {
    const [isLoading, setIsLoading] = useState(true);
    const [imageURI, setImageURI] = useState(feed.image_urls[0]);
    const hasVideo = feed.image_urls.length == 0 && feed.video_urls.length == 1;
    const hasMultipleVideos = feed.image_urls.length == 0 && feed.video_urls.length > 1;
    const hasMultipleimages = feed.video_urls.length == 0 && feed.image_urls.length > 1;
    useEffect(() => {
        async function fetchThumbnail() {
            if (!imageURI && feed.video_urls.length > 0) {
                const { uri } = await VideoThumbnails.getThumbnailAsync(feed.video_urls[0], { time: 0 });
                setImageURI(uri);
            }
        }
        fetchThumbnail();
    }, [])
    return (
        <View style={{ width: postsCount > 2 ? '32%' : '60%', margin: 2, }}>
            <TouchableOpacity onPress={onPress}>
                <Image
                    style={styles.image}
                    source={{ uri: imageURI, cache: 'force-cache' }}
                    onLoadStart={() => setIsLoading(true)}
                    onLoadEnd={() => setIsLoading(false)}
                />
            </TouchableOpacity>
            {hasVideo && !hasMultipleVideos && <View style={styles.videoIndicator}>
                <Ionicons name='videocam-outline' color='#FFF' />
            </View>}
            {hasMultipleVideos && !hasMultipleimages && <View style={styles.videoIndicator}>
                <MaterialCommunityIcons name='play-box-multiple-outline' color='#FFF' />
            </View>
            }
            {hasMultipleimages && <View style={styles.videoIndicator}>
                <MaterialCommunityIcons name='image-multiple-outline' color='#FFF' />
            </View>
            }
            {isLoading && <View style={styles.skeleton} />}
        </View>
    );
}

const styles = StyleSheet.create({
    image: {
        height: 140,
        width: "100%",
    },
    skeleton: {
        height: 140,
        width: '100%',
        backgroundColor: '#E1E9EE',
        position: 'absolute',
        zIndex: 1,
    },
    videoIndicator: {
        position: 'absolute',
        zIndex: 2,
        top: 0,
        right: 0,
        // backgroundColor: 'rgba(0, 0, 0, 0.5)',
        padding: 4,
    }
});

export default Post;