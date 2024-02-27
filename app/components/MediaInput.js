'use strict';
import React, { useEffect } from "react";
import { View, StyleSheet, Image, TouchableWithoutFeedback, Alert } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import colours from "../config/colours";
import * as ImagePicker from 'expo-image-picker'
import { Video } from 'expo-av';
import * as VideoThumbnails from 'expo-video-thumbnails';
import { compressVideo,compressImage } from "../util/media";


function MediaInput({ onChangeMedia, style, testID = "", media }) {
    const videoRef = React.createRef();
    useEffect(() => {
        requestPermissions()
    }, [])


    const requestPermissions = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            alert('Sorry, we need camera roll permissions to make this work!');
        }
    }

    const extractMedia = async (assets) => {
        const mediaAsset = assets[0];
        const compressedMedia = mediaAsset.type === 'video' ? await compressVideo(mediaAsset.uri) : await compressImage(mediaAsset.uri);
        console.log('Compressed Media: ', compressedMedia)
        return mediaAsset;
    }

    const handlePress = () => {
        if (!media) selectMedia();
        else Alert.alert('Delete', `Are you sure you want to delete this ${media.video ? 'video' : 'image'}?`, [
            { text: 'Yes', onPress: () => onChangeMedia(null) },
            { text: 'No' }
        ]);
    }
    const selectMedia = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            allowsEditing: false,
            quality: 0.8,
            videoMaxDuration: 60,
        });
        try {
            if (!result.canceled) {
                const mediaExtract = await extractMedia(result.assets);
                console.log("Media selections: ", result.assets)
                if (mediaExtract.type === 'video') {
                    // Generate and set the video thumbnail
                    const thumbnail = await VideoThumbnails.getThumbnailAsync(mediaExtract.uri, {
                        time: 0,
                    });
                    onChangeMedia({ thumbnail: thumbnail.uri, video: mediaExtract.uri });
                } else {
                    onChangeMedia({ uri: mediaExtract.uri });
                }
            }
        } catch (error) {
            console.error('Error -> ', error)
        }

    }

    return (
        <TouchableWithoutFeedback testID={testID} onPress={handlePress} >
            <View style={[styles.container, style]}>
                {!media && <MaterialCommunityIcons color={colours.medium} size={40} name="camera" />}
                {media && media.video && (
                    <>
                        <Image source={{ uri: media.thumbnail }} style={styles.image} />
                        <MaterialCommunityIcons name="play" size={30} color={colours.light} style={styles.playIcon} />
                    </>
                )}
                {media && !media.video && <Image source={{ uri: media.uri }} style={styles.image} />}
                {/* {imageUri && isVideo && (
                    <Video
                        ref={handleVideoRef}
                        source={{ uri: imageUri }}
                        style={styles.video}
                        useNativeControls
                        resizeMode="contain"
                        isLooping
                        onPlaybackStatusUpdate={handleVideoStatus}
                    />
                )} */}
            </View>
        </TouchableWithoutFeedback>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        backgroundColor: colours.light,
        borderRadius: 10,
        justifyContent: 'center',
        overflow: 'hidden',
        height: 100,
        width: 100,
    },
    image: {
        height: "100%",
        width: "100%",
    },
    playIcon: {
        position: 'absolute',
    },

})


export default MediaInput;


