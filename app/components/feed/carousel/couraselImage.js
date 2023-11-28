import React, { useState } from 'react';
import { Image,StyleSheet,View,Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const CouraselImage = ({ uri }) => {
    
    const [isImageLoading, setIsImageLoading] = useState(true);
    return (
        <>
            {isImageLoading && <View style={styles.skeleton} />}
            <Image
                source={{ uri: uri }}
                style={styles.image}
                onLoadStart={() => setIsImageLoading(true)}
                onLoadEnd={() => setIsImageLoading(false)}
            />
        </>

    );
};

const styles = StyleSheet.create({
    image: {
        width,
        height: 400,
    },
    skeleton: {
        width,
        height: 400,
        backgroundColor: '#E1E9EE',
        position: 'absolute',
        zIndex: 1,
    },
});

export default CouraselImage;