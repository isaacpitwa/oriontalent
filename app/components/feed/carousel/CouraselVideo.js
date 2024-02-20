import React, { useRef, useState,useEffect } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity,Text, } from 'react-native';
import { Video, ResizeMode , } from 'expo-av';
import { IconButton } from 'react-native-paper';
import { useIsFocused } from '@react-navigation/native';


const { width } = Dimensions.get('window');

/**
 * Renders a carousel video component.
 *
 * @param {Object} props - The component props.
 * @param {string} props.uri - The URI of the video source.
 * @returns {JSX.Element} The rendered component.
 */
const CouraselVideo = ({ uri}) => {
    const [isVideoLoading, setIsVideoLoading] = useState(true);
    const [status, setStatus] = React.useState({});
    const video = useRef(null);
    const [isMuted, setIsMuted] = useState(true);
    const [error, setError] = useState(null);
    const isFocused = useIsFocused();
    const toggleMute = () => {
        video.current.setStatusAsync({ isMuted: !isMuted });
        setIsMuted(!isMuted);
    };

    useEffect(() => {
        // Mute the video when the component is not in focus
        if(!isFocused) {
            video.current.setStatusAsync({ isMuted: true });
            setIsMuted(true);
        }
        console.log(`uri:${uri}  is focused:${isFocused}`)
    }, [isFocused]);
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
                <TouchableOpacity style={styles.muteButton} onPress={toggleMute}>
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
        bottom: 8,
        right: 0,
        zIndex: 2,
    },
});

export default CouraselVideo;
