import React from 'react';
import { View, Dimensions, StyleSheet, FlatList } from 'react-native';
const { width } = Dimensions.get('window');
import colours from '../../config/colours';


const FeedSkeleton = ({ count = 1 }) => {
    return (
        <FlatList
            data={Array(count).fill(count)}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item, index }) => (
                <View role="feed-loader" style={styles.container} >
                    <View style={styles.topSection}>
                        <View style={styles.profileSkeleton} />
                        <View style={{ flex: 1 }}>
                            <View style={styles.skeletonText} />
                            <View style={styles.skeletonText} />
                        </View>
                    </View>
                    <View style={styles.middleSection}>
                        <View style={styles.FeedImageskeleton} />
                    </View>
                </View>
            )}
        />
    );
};

const styles = StyleSheet.create({
    profileSkeleton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#E1E9EE',
        // position: 'absolute',
        // zIndex: 1,
        marginLeft: 15,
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