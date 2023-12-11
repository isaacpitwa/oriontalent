import React, {useRef} from 'react'
import { View, Text, StyleSheet, ScrollView } from 'react-native'
import ImageInput from './ImageInput';

function SingleImageInput({imageUri, onRemoveImage, onAddImage, style, testID=""}) {    
    return (
        <View>
                <View style={styles.container}>
                    {
                        imageUri &&
                        <ImageInput testID={testID}  imageUri={imageUri} onChangeImage={() => onRemoveImage(imageUri)} style={style}/>
                    }
                    {
                        !imageUri &&
                        <ImageInput testID={testID} onChangeImage={(imageUri) => onAddImage(imageUri)} style={style}/>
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