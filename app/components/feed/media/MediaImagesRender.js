import React from 'react';
import { Image, View, StyleSheet, Dimensions } from 'react-native';
import { useState } from 'react';
import ImageCarousel from '../carousel/ImageCarousel';


/**
 * Renders the media images for the feed.
 *
 * @param {Object} props - The component props.
 * @param {Array} props.feedImages - The array of feed images.
 * @returns {JSX.Element} The rendered component.
 */
const MediaImagesRender = ({ feedImages }) => {
    const [isImageLoading, setIsImageLoading] = useState(true);
    return (
        <View>
            {feedImages.length == 1 &&
                <Image style={styles.feedImage}
                    source={{ uri: feedImages[0] }}
                    onLoadStart={() => setIsImageLoading(true)}
                    onLoadEnd={() => setIsImageLoading(false)}
                    resizeMode='cover'
                />
            }
            {feedImages.length == 1 && isImageLoading && <View style={styles.FeedImageskeleton} />}

            {feedImages.length > 1 && <ImageCarousel images={feedImages} />}
        </View>
    );
};

const styles = StyleSheet.create({
    feedImage: {
        height: '100%',
        width: "100%",
    },
    FeedImageskeleton: {
        height: 400,
        width: '100%',
        backgroundColor: '#E1E9EE',
        position: 'absolute',
        zIndex: 1,
    },
})

export default MediaImagesRender;