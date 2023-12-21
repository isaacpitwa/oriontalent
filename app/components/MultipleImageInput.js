import React, {useRef} from 'react'
import { View, Text, StyleSheet, ScrollView } from 'react-native'
import ImageInput from './ImageInput';

function MultipleImageInput({imageUris = [], onRemoveImage, onAddImage, style}) {
    const scrollView = useRef();
    
    return (
        <View testID="multiple-image-input-container">
            <ScrollView ref={scrollView} horizontal onContentSizeChange={() => scrollView.current.scrollToEnd()}>
                <View style={styles.container}>
                    {imageUris.map((uri) => (
                        <View key={uri} style={styles.image}>
                            <ImageInput  imageUri={uri} onChangeImage={() => onRemoveImage(uri)} testID='image-input' />
                        </View>
                    ))}
                    <ImageInput onChangeImage={(uri) => onAddImage(uri)} style={style} testID='add-button'/>
                </View>
            </ScrollView>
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

export default MultipleImageInput;