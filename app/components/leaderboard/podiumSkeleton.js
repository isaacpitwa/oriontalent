import React from 'react';
import { View, StyleSheet } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
const PodiumSkeleton = () => {
    return (
        <View style={styles.container}>
            <RunnerUpSkeleton/>
            <RunnerUpSkeleton isLeading={true}/>
            <RunnerUpSkeleton/>
        </View>
    );
};


export const RunnerUpSkeleton = ({isLeading = false}) => {
    return (
        <View style={styles.loadingcontainer}>
        { isLeading && <FontAwesome5 name="crown" size={24} color="#E1E9EE" style={{ marginBottom: 5, }} />}
            <View style={styles.loadingAvatar}></View>
            <View style={styles.skeletonText}></View>
            <View style={styles.skeletonText}></View>
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        paddingVertical: 16,
        paddingHorizontal: 16,
    },
    header: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerText: {
        fontSize: 20,
        fontWeight: '600',
    },
    leaderContainer: {
        borderColor: '#D3D3D3',
        borderWidth: 1,
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 8,
        alignItems: 'center',
        flexDirection: 'column',
    },
    leaderText: {
        fontSize: 16,
        fontWeight: '600',
        paddingTop: 10,
    },
    leaderPoints: {
        fontSize: 14,
        fontWeight: '500',
        paddingTop: 2,
    },
    userContainer: {
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    usernameText: {
        fontSize: 14,
        color: '#A9A9A9',
    },
    loadingcontainer: {
        borderColor: '#D3D3D3',
        borderWidth: 1,
        borderRadius: 8,
        padding: 8,
        alignItems: 'center',
        flexDirection: 'column',
    },
    loadingAvatar: {
        width: 90,
        height: 90,
        borderRadius: 50,
        backgroundColor: '#E1E9EE',
        marginBottom: 8
    },
    skeletonText: {
        backgroundColor: '#E1E9EE',
        height: 10,
        marginBottom: 4,
        borderRadius: 4,
        width: '98%'
    }
});
export default PodiumSkeleton;