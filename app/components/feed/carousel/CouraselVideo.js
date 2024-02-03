import React, { useRef, useState } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity,Text } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { IconButton } from 'react-native-paper';

const { width } = Dimensions.get('window');

/**
 * Renders a carousel video component.
 *
 * @param {Object} props - The component props.
 * @param {string} props.uri - The URI of the video source.
 * @returns {JSX.Element} The rendered component.
 */
const CouraselVideo = ({ uri ,isSingle=false}) => {
    const [isVideoLoading, setIsVideoLoading] = useState(true);
    const [status, setStatus] = React.useState({});
    const video = useRef(null);
    const [isMuted, setIsMuted] = useState(true);
    const [error, setError] = useState(null);
    const toggleMute = () => {
        video.current.setStatusAsync({ isMuted: !isMuted });
        setIsMuted(!isMuted);
    };
    return (
        <View>
            <View style={styles.videoContainer}>
                <Video
                    ref={video}
                    style={styles.feedVideo}
                    source={{
                        uri,
                    }}
                    resizeMode={ResizeMode.COVER}
                    isLooping={true}
                    isMuted={isMuted}
                    playsInSilentLockedModeIOS={true}
                    // useNativeControls={true}
                    shouldPlay={true}
                    onPlaybackStatusUpdate={(status) => setStatus(() => status)}
                    onError={(error) => {
                        console.log('Error Loading Video', error)
                        setError(error);
                    }}
                    onLoadStart={() => setIsVideoLoading(true)}
                    onLoad={() => {
                        setIsVideoLoading(false);
                        setError(null);
                    }}
                />
                <TouchableOpacity style={isSingle ? styles.singleVideoMuteButton:styles.muteButton} onPress={toggleMute}>
                    <IconButton
                        icon={isMuted ? 'volume-off' : 'volume-high'}
                        iconColor='#fff'
                        size={18}
                    />
                </TouchableOpacity>
            </View>
            {isVideoLoading && (<View style={styles.videoSkeleton} >
                {error && <Text>{error}</Text>}
            </View>)}
        </View>
    );
};

const styles = StyleSheet.create({
    videoContainer: {
        position: 'relative',
    },
    feedVideo: {
        height: 400,
        width: width,
    },
    videoSkeleton: {
        height: 400,
        width: '100%',
        backgroundColor: '#E1E9EE',
        position: 'absolute',
        zIndex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
    },
    muteButton: {
        position: 'absolute',
        bottom: 40,
        right: 0,
        zIndex: 2,
    },
    singleVideoMuteButton: {
        position: 'absolute',
        right: 0,
        zIndex: 2,
        bottom: 8
    }
});

export default CouraselVideo;
