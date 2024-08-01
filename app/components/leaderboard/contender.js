import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import AppImage from '../feed/carousel/CarouselImage';
import AppText from '../AppText';
import CONFIG from '../../util/Config';

const Contender = ({ contender, index }) => {
    const { count, user_id: {username, fullname, profileImage} } = contender
    return (
        <View style={styles.userContainer}>
            <Text>{index + 4}</Text>
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                flex: 1,
                marginLeft: 8,
            }}>
                <AppImage
                    isProfile={true}
                    uri={profileImage}
                    size={36}
                />
                <View style={{
                    marginLeft: 8
                }}>
                    <AppText style={styles.leaderText}>{fullname}</AppText>
                    <AppText style={styles.usernameText}>@{username}</AppText>
                </View>
            </View>
            <AppText style={styles.leaderPoints}>{count} {CONFIG.POINTS_LABEL}</AppText>
        </View>
    );
};
const styles = StyleSheet.create({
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
    }
});

export default Contender;