import React, { useRef } from 'react';
import { View, Image, Dimensions, ScrollView, Animated, StyleSheet } from 'react-native';

const { width: windowWidth } = Dimensions.get('window');

const ImageCarousel = ({images}) => {
  console.log(images)
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <View>
      <ScrollView
        horizontal
        alwaysBounceHorizontal 
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={1}
      >
        {images.map((image, index) => (
          <Image
            key={index}
            source={{ uri: image }}
            style={[styles.image, { width: 30, height : 30 }]}
            resizeMode="cover"
          />
        ))}
      </ScrollView>
      <View style={styles.pagination}>
        {images.map((_, i) => {
          const opacity = scrollX.interpolate({
            inputRange: [(i - 1) * windowWidth, i * windowWidth, (i + 1) * windowWidth],
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });

          return <Animated.View key={i} style={[styles.paginationDot, { opacity }]} />;
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    height: 30,
    borderRadius: 20,
  },
  pagination: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
  },
  paginationDot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#888',
    marginHorizontal: 8,
  },
});

export default ImageCarousel;
