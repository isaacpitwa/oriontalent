import React from 'react';
import { StyleSheet, View } from 'react-native';

const ContenderSkeleton = () => {
    return (
        <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginLeft: 8,
            marginTop:8,
            flex:1,           
        }}>
            <View style={styles.loadingAvatar}></View>
            <View style={{
                marginLeft: 8,
                flex:1,
            }}>
                <View style={styles.skeletonText}></View>
                <View style={styles.skeletonText}></View>
            </View>
            <View style={styles.pointText}></View>
        </View>
    );
};

const styles = StyleSheet.create({
    loadingAvatar: {
        width: 50,
        height: 50,
        borderRadius: 50,
        backgroundColor: '#E1E9EE',
        marginBottom: 8
    },
    skeletonText: {
        backgroundColor: '#E1E9EE',
        width:100,
        height: 14,
        marginBottom: 4,
        borderRadius: 4,
    },
    pointText: {
        height: 16,
        backgroundColor: '#E1E9EE',
        borderRadius: 4,
        width: 50,
        marginRight: 16,
    },
})

export default ContenderSkeleton;