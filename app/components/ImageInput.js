'use strict';
import React, { useEffect, useState } from "react";
import { View, StyleSheet, Image, TouchableWithoutFeedback, Alert } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import colours from "../config/colours";
import * as ImagePicker from 'expo-image-picker'

function ImageInput({ imageUri, onChangeImage, style }) {
    const [accessStatus, setAccessStatus] = useState(null);
    useEffect(() => {
        if (accessStatus && accessStatus != 'granted') {
            requestPermissions()
        }
    }, [])


    const requestPermissions = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        setAccessStatus(status);
        if (status !== 'granted') {
            alert('Sorry, we need camera roll permissions to make this work!');
        }
    }

    const extractImage = (assets) => {
        return assets[0]
    }

    const handlePress = async () => {
        if (accessStatus && accessStatus != 'granted') {
            requestPermissions();
            return
        }
        if (!imageUri) selectImage();
        else Alert.alert('Delete', 'Are you sure you want to delete this image?', [
            { text: 'Yes', onPress: () => onChangeImage(null) },
            { text: 'No' }
        ]);
    }
    const selectImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 0.5
        });
        if (result.assets && result.assets.length > 0) {
            try {
                if (!result.canceled) {
                    onChangeImage(extractImage(result.assets).uri);
                }
            } catch (error) {
                console.error('Error -> ', error)
            }
        }
    }

    return (
        <TouchableWithoutFeedback onPress={handlePress}>
            <View style={[styles.container, style]}>
                {!imageUri && <MaterialCommunityIcons color={colours.medium} size={40} name="camera" />}
                {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
            </View>
        </TouchableWithoutFeedback>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        backgroundColor: '#E1E9EE',
        borderRadius: 10,
        justifyContent: 'center',
        overflow: 'hidden',
        height: 100,
        width: 100
    },
    image: {
        height: "100%",
        width: "100%",
    }
})


export default ImageInput;


