import { useState, useRef, useCallback, useEffect } from 'react';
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
const VideoCarousel = ({ videos, title, isViewable }) => {

    const [activeIndex, setActiveIndex] = useState(0);
    const [muteCourasel, setCouraselMute] = useState(true);

    const flatlistRef = useRef();

    const handleOnScroll = useCallback((event) => {
        const contentOffset = event.nativeEvent.contentOffset;
        const currentIndex = Math.round(contentOffset.x / width);
        setActiveIndex(currentIndex);
    }, []);

    const handleOnViewableItemsChanged = ({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setActiveIndex(viewableItems[0].index);
        }
    };

    const viewabilityConfigCallbackPairs = useRef([
        { onViewableItemsChanged: handleOnViewableItemsChanged, },
    ]);
    const handleOnVideoMute = (mute) => {
        console.log("Muting Courasel with Value", mute)
        setCouraselMute(mute);
    }
    return (
        <View>
            <FlatList
                ref={flatlistRef}
                data={videos}
                renderItem={({ item, index }) => (<CouraselVideo uri={item} isViewable={isViewable && activeIndex == index} title={title} setCouraselMute={handleOnVideoMute} isMute={muteCourasel} />)}
                horizontal
                pagingEnabled
                onScroll={handleOnScroll}
                // onViewableItemsChanged={handleOnViewableItemsChanged}
                // viewabilityConfig={{
                //     itemVisiblePercentThreshold: 50  // adjust as needed
                // }}
                showsHorizontalScrollIndicator={false}
                snapToAlignment="center"
                style={styles.container}
                viewabilityConfigCallbackPairs={
                    viewabilityConfigCallbackPairs.current
                }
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