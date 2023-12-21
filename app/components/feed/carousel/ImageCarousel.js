import { useState, useRef, useCallback } from 'react';

import { 
  View, 
  Image,
  FlatList,
  Dimensions,
  StyleSheet
} from 'react-native';
<<<<<<< HEAD
=======
import CouraselImage from './couraselImage';
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09

const { width } = Dimensions.get('window');

const ImageCarousel = ({ images }) => {
 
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
        data={images}
        renderItem={({item}) => (
<<<<<<< HEAD
          <Image 
            source={{uri: item}}
            style={styles.image}
=======
          <CouraselImage 
            uri={item}
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
          />  
        )}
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

<<<<<<< HEAD
      <View style={{flexDirection: 'row', justifyContent: 'center'}}>
=======
      <View style={{flexDirection: 'row', justifyContent: 'center',marginTop: 4}}>
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
        {images.map((image, index) => (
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
    image: {
        width,
        height: 400,
    }

});

export default ImageCarousel;