import React, {useRef} from 'react'
import { View, Text, StyleSheet, ScrollView } from 'react-native'
import ImageInput from './ImageInput';

function SingleImageInput({imageUri, onRemoveImage, onAddImage}) {    
    return (
        <View>
                <View style={styles.container}>
                    {
                        imageUri &&
                        <ImageInput  imageUri={imageUri} onChangeImage={() => onRemoveImage(imageUri)} />
                    }
                    {
                        !imageUri &&
                        <ImageInput onChangeImage={(imageUri) => onAddImage(imageUri)}/>
                    }
                </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
    },
    image:{
        marginRight: 10
    }
})

export default SingleImageInput;