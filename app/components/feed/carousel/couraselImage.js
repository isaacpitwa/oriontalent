import React, { useState } from 'react';
import { Image,StyleSheet,View,Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const AppImage = ({ uri, isProfile}) => {
    
    const [isImageLoading, setIsImageLoading] = useState(true);
    return (
        <>
            {isImageLoading && <View style={ isProfile ? styles.profileSkeleton : styles.skeleton} />}
            <Image
                source={{ uri: uri, cache: 'force-cache' }}
                style={ isProfile ? styles.profileImage :styles.image}
                onLoadStart={() => setIsImageLoading(true)}
                onLoadEnd={() => setIsImageLoading(false)}
                resizeMode='cover'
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
    profileImage: {
        width: 60,
        height: 60,
        borderRadius: 30
    },
    profileSkeleton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#E1E9EE',
        position: 'absolute',
        zIndex: 1,
    }
});

export default AppImage;