import { useState, useRef, useCallback } from 'react';
import {
    View,
    FlatList,
    Dimensions,
    StyleSheet
} from 'react-native';
import CouraselVideo from './CouraselVideo';

const { width } = Dimensions.get('window');

/**
 * VideoCarousel component displays a carousel of videos.
 *
 * @param {Object[]} videos - An array of video URIs.
 * @returns {JSX.Element} - The rendered VideoCarousel component.
 */
const VideoCarousel = ({ videos }) => {

    const [activeIndex, setActiveIndex] = useState(0);

    const flatlistRef = useRef();

    const handleOnScroll = useCallback((event) => {
        const contentOffset = event.nativeEvent.contentOffset;
        const currentIndex = Math.round(contentOffset.x / width);
        setActiveIndex(currentIndex);
    }, []);

    const handleOnViewableItemsChanged = useCallback(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setActiveIndex(viewableItems[0].index);
        }
    }, []);

    return (
        <View>
            <FlatList
                ref={flatlistRef}
                data={videos}
                renderItem={({ item }) => (<CouraselVideo uri={item} />)}
                horizontal
                pagingEnabled
                onScroll={handleOnScroll}
                onViewableItemsChanged={handleOnViewableItemsChanged}
                viewabilityConfig={{
                    itemVisiblePercentThreshold: 50  // adjust as needed
                }}
                showsHorizontalScrollIndicator={false}
                snapToAlignment="center"
                style={styles.container}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 4 }}>
                {videos.map((_videos, index) => (
                    <View
                        key={index}
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: 5,
                            margin: 1,
                            backgroundColor: activeIndex === index ? '#aaa' : '#ccc'
                        }}
                    />
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 400,
        overflow: 'hidden',
    },
});

export default VideoCarousel;