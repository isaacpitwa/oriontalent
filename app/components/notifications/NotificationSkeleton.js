import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import colours from '../../config/colours';
const NotificationSkeleton = ({ number = 1 }) => {
    return (
        <FlatList
            data={[...Array(number).keys()]}
            keyExtractor={(item) => item.toString()}
            renderItem={({ item }) => (
                <View role="notification-loader" style={styles.container} >
                    <View style={styles.topSection}>
                        <View style={styles.profileSkeleton} />
                        <View style={{ flex: 1 }}>
                            <View style={styles.skeletonText} />
                            <View style={styles.skeletonText} />
                        </View>
                    </View>
                </View>
            )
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
export default NotificationSkeleton;