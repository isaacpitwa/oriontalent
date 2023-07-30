import {
    Image,
    StyleSheet,
    Text,
    View,
    Dimensions,
    Animated,
    Easing,
  } from 'react-native';
  import React from 'react';
  
  const {width, height} = Dimensions.get('window');
  console.log('width', width);
  const SlideItem = ({item}) => {
    console.log('item', item);
    const translateYImage = new Animated.Value(40);
  
    return (
      <View style={styles.container}>
        <Image
          source={{uri : item}}
          resizeMode="cover"
          style={styles.image}
        />
      </View>
    );
  };
  
  export default SlideItem;
  
  const styles = StyleSheet.create({
    container: {
      width: 290,
      height,
      alignItems: 'center',
    },
    image: {
      // flex: 1,

      width: "100%",
      // width: 300,
      height: 320,
    },
  });