// import React, { useCallback, memo, useRef, useState } from "react";
// import {
//   FlatList,
//   View,
//   Dimensions,
//   Text,
//   StyleSheet,
//   Image,
// } from "react-native";

// const { width: windowWidth, height: windowHeight } = Dimensions.get("window");

// const styles = StyleSheet.create({
//   slide: {
//     height: 200,
//     width: windowWidth,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   slideImage: { width: "100%", height: 200 },
//   slideTitle: { fontSize: 24 },
//   slideSubtitle: { fontSize: 18 },

//   pagination: {
//     position: "absolute",
//     bottom: 8,
//     width: "100%",
//     justifyContent: "center",
//     flexDirection: "row",
//   },
//   paginationDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     marginHorizontal: 2,
//   },
//   paginationDotActive: { backgroundColor: "lightblue" },
//   paginationDotInactive: { backgroundColor: "gray" },

//   carousel: { flex: 1 },
// });

// const slideList = Array.from({ length: 3 }).map((_, i) => {
//   return {
//     id: i,
//     image: `https://picsum.photos/1440/2842?random=${i}`,
//     title: `This is the title ${i + 1}!`,
//     subtitle: `This is the subtitle ${i + 1}!`,
//   };
// });

// const Slide = memo(function Slide({ data }) {
//   return (
//     <View style={styles.slide}>
//       <Image source={{ uri: data.image }} style={styles.slideImage}></Image>
//     </View>
//   );
// });

// function Pagination({ index, images }) {
//   return (
//     <View style={styles.pagination} pointerEvents="none">
//       {slideList.map((_, i) => {
//         return (
//           <View
//             key={i}
//             style={[
//               styles.paginationDot,
//               index === i
//                 ? styles.paginationDotActive
//                 : styles.paginationDotInactive,
//             ]}
//           />
//         );
//       })}
//     </View>
//   );
// }

// export default function Carousel({images}) {
//   console.log(images)
//   const [index, setIndex] = useState(0);
//   const indexRef = useRef(index);
//   indexRef.current = index;
//   const onScroll = useCallback((event) => {
//     const slideSize = event.nativeEvent.layoutMeasurement.width;
//     const index = event.nativeEvent.contentOffset.x / slideSize;
//     const roundIndex = Math.round(index);

//     const distance = Math.abs(roundIndex - index);

//     // Prevent one pixel triggering setIndex in the middle
//     // of the transition. With this we have to scroll a bit
//     // more to trigger the index change.
//     const isNoMansLand = 0.4 < distance;

//     if (roundIndex !== indexRef.current && !isNoMansLand) {
//       setIndex(roundIndex);
//     }
//   }, []);

//   const flatListOptimizationProps = {
//     initialNumToRender: 0,
//     maxToRenderPerBatch: 1,
//     removeClippedSubviews: true,
//     scrollEventThrottle: 16,
//     windowSize: 2,
//     keyExtractor: useCallback(s => String(s.id), []),
//     getItemLayout: useCallback(
//       (_, index) => ({
//         index,
//         length: windowWidth,
//         offset: index * windowWidth,
//       }),
//       []
//     ),
//   };

//   const renderItem = useCallback(function renderItem({ item }) {
//     return <Slide data={item} />;
//   }, []);

//   return (
//     <>
//       <FlatList
//         data={slideList}
//         style={styles.carousel}
//         renderItem={renderItem}
//         pagingEnabled
//         snapToAlignment="center"
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         bounces={false}
//         onScroll={onScroll}
//         {...flatListOptimizationProps}
//       />
//       <Pagination index={index}></Pagination>
//     </>
//   );
// }



// import Slider from "../components/feed/carousel/Slider"
import Screen from "../components/Screen"
// import { View, Text } from "react-native"
// import Carousel from 'react-native-snap-carousel-v4';

// function Testing() {

//   const data = ["https://orion-filestore.s3.ap-southeast-2.amazonaws.com/images-1690380250407.jpeg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIA5GE3UNAKOZXSKC6B%2F20230726%2Fap-southeast-2%2Fs3%2Faws4_request&X-Amz-Date=20230726T140647Z&X-Amz-Expires=36000&X-Amz-Signature=1af35e70b44a2d0e1032eb4484519b7c899f8872f34adbfbebb66bf0a7940254&X-Amz-SignedHeaders=host&x-id=GetObject", "https://orion-filestore.s3.ap-southeast-2.amazonaws.com/images-1690380252028.jpeg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIA5GE3UNAKOZXSKC6B%2F20230726%2Fap-southeast-2%2Fs3%2Faws4_request&X-Amz-Date=20230726T140647Z&X-Amz-Expires=36000&X-Amz-Signature=807e547cc1c2f662974d500bf8e7984767b4d90c31b0b4cd4308c67ba787753c&X-Amz-SignedHeaders=host&x-id=GetObject", "https://orion-filestore.s3.ap-southeast-2.amazonaws.com/images-1690380252645.jpeg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIA5GE3UNAKOZXSKC6B%2F20230726%2Fap-southeast-2%2Fs3%2Faws4_request&X-Amz-Date=20230726T140647Z&X-Amz-Expires=36000&X-Amz-Signature=d8444cac5ea4a873ae33dbddbd9446ecc30bfd70afef8a40b34407ab367d84aa&X-Amz-SignedHeaders=host&x-id=GetObject"]

//     return (
//         <Screen>
//             <Text>Screen</Text>
            
//         </Screen>
//     )
// }

// export default Testing
// ImageCarousel.js

import { useState, useRef, useCallback } from 'react';

import { 
  View, 
  Image,
  FlatList,
  Dimensions
} from 'react-native';

const { width } = Dimensions.get('window');

const ImageCarousel = ({ images }) => {

    const data = ["https://picsum.photos/1440/2842?random=1", "https://picsum.photos/1440/2842?random=2", "https://picsum.photos/1440/2842?random=3"]
 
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
        data={data}
        renderItem={({item}) => (
          <Image 
            source={{uri: item}}
            style={{ width, height: 200 }}
          />  
        )}
        horizontal
        pagingEnabled
        onScroll={handleOnScroll}
        onViewableItemsChanged={handleOnViewableItemsChanged}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 50  // adjust as needed
        }}      
    />

      <View style={{flexDirection: 'row', justifyContent: 'center'}}>
        {data.map((image, index) => (
          <View 
            key={index}
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: activeIndex === index ? '#aaa' : '#ccc' 
            }}
          />
        ))}
      </View>

    </View>
  );
}

export default ImageCarousel;