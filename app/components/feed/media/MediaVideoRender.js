import React, { useRef, useState } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { IconButton } from 'react-native-paper';

const { width, height } = Dimensions.get('window');

const MediaVideoRender = ({ feedVideos }) => {
    const [isImageLoading, setIsImageLoading] = useState(true);
    const [status, setStatus] = React.useState({});
    const video = useRef(null);
    const [isMuted, setIsMuted] = useState(true);

    const toggleMute = () => {
        video.current.setStatusAsync({ isMuted: !isMuted });
        setIsMuted(!isMuted);
    };

    return (
        <View>
            {feedVideos.length == 1 && (
                <View style={styles.videoContainer}>
                    <Video
                        ref={video}
                        style={styles.feedImage}
                        source={{
                            uri: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
                        }}
                        resizeMode={ResizeMode.COVER}
                        isLooping={true}
                        isMuted={isMuted}
                        playsInSilentLockedModeIOS={true}
                        shouldPlay
                        onPlaybackStatusUpdate={(status) => setStatus(() => status)}
                        onError={(error) => console.log('Error Loading Video', error)}
                        onLoadStart={() => setIsImageLoading(true)}
                        onLoad={() => setIsImageLoading(false)}
                    />
                    <TouchableOpacity style={styles.muteButton} onPress={toggleMute}>
                        <IconButton
                            icon={isMuted ? 'volume-off' : 'volume-high'}
                            iconColor='#fff'
                            size={30}
                        />
                    </TouchableOpacity>
                </View>
            )}
            {feedVideos.length == 1 && isImageLoading && (
                <View style={styles.FeedVideoskeleton} />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    videoContainer: {
        position: 'relative',
    },
    feedImage: {
        height: 300,
        width: width,
    },
    FeedVideoskeleton: {
        height: 300,
        width: '100%',
        backgroundColor: '#E1E9EE',
        position: 'absolute',
        zIndex: 1,
    },
    muteButton: {
        position: 'absolute',
        bottom: 8,
        right: 0,
        zIndex: 2,
    },
});

export default MediaVideoRender;
