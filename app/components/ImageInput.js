import React, { useEffect } from "react";
import { View, StyleSheet, Image, TouchableWithoutFeedback, Alert } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import colours from "../config/colours";
import * as ImagePicker from 'expo-image-picker'

function ImageInput({imageUri, onChangeImage}){
    useEffect(() =>{
        requestPermissions()
    },[])


    const requestPermissions = async () => {
        const {status} = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if(status !== 'granted'){
            alert('Sorry, we need camera roll permissions to make this work!');
        }
    }

    const handlePress = () =>{
        console.log(imageUri)
        if(!imageUri) selectImage();
        else Alert.alert('Delete', 'Are you sure you want to delete this image?',[
            {text: 'Yes', onPress: () => onChangeImage(null)},
            {text: 'No'}
        ]);
    }
    const selectImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.5
        });
        try {
            if(!result.canceled){
                console.log("Result -> ",result.assets.uri)
                onChangeImage(result.assets.uri);
            } 
        } catch (error) {
            console.error(error)
        }
        
    }

    return (
        <TouchableWithoutFeedback onPress={handlePress}>
            <View style={styles.container}>
                {!imageUri && <MaterialCommunityIcons color={colours.medium} size={40} name="camera" />}
                {imageUri && <Image source={{uri: imageUri}} style={styles.image} />}
            </View>
        </TouchableWithoutFeedback>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        backgroundColor:colours.light,
        borderRadius: 15,
        justifyContent: 'center',
        overflow: 'hidden',
        height:100,
        width:100
    },
    image:{
        height:"100%",
        width:"100%",
    }
})


export default ImageInput;


