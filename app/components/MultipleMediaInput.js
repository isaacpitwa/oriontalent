import React, { useRef } from 'react'
import { View, Text, StyleSheet, ScrollView } from 'react-native'
import MediaInput from './MediaInput';

function MultipleMediaInput({ mediaCollection = [], onRemoveMedia, onAddMedia, style }) {
    const scrollView = useRef();

    return (
        <View testID="multiple-image-input-container">
            <ScrollView ref={scrollView} horizontal onContentSizeChange={() => scrollView.current.scrollToEnd()} showsHorizontalScrollIndicator={false}>
                <View style={styles.container}>
                    {mediaCollection.map((media) => (
                        <View key={media.uri ?? media.video} style={styles.image}>
                            <MediaInput onChangeMedia={() => onRemoveMedia(media)} media={{ ...media }} testID='image-input' />
                        </View>
                    ))}
                    {mediaCollection.length <= 3 && (<MediaInput onChangeMedia={(media) => onAddMedia(media)} style={style} testID='add-button' />)}
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
    },
    image: {
        marginRight: 10
    }
})

export default MultipleMediaInput;