import React from 'react';
import { View, Dimensions, StyleSheet, FlatList } from 'react-native';
import colours from '../../config/colours';
import FeekSkeleton from './FeekSkeleton';


const FeedSkeleton = ({ count = 1 }) => {
    return (
        <FlatList
            data={Array(count).fill(count)}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item, index }) => (<FeekSkeleton key={index}/>)
            }
        />
    );
};

const styles = StyleSheet.create({
    profileSkeleton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#E1E9EE',
        marginLeft: 4,
    },
    container: {
        borderBottomColor: colours.black,
    },
    topSection: {
        alignItems: "flex-start",
        flexDirection: "row",
        padding: 10,
        marginTop: 18,
    },
    endorse: {
        alignItems: "flex-start",
        flexDirection: "row",
        marginTop: 5,
        marginBottom: 5
    },
    endorseSection: {
        flexDirection: "row",
        alignItems: "center",
        marginRight: 20
    },
    FeedImageskeleton: {
        height: 280,
        width: '100%',
        backgroundColor: '#E1E9EE',
    },
    skeletonText: {
        backgroundColor: '#E1E9EE',
        height: 20,
        marginBottom: 8,
        marginLeft: 10,
        borderRadius: 4,
      },
})

export default FeedSkeleton;