import React, { useEffect } from 'react';
import { SafeAreaView, Text, View, StyleSheet, FlatList } from 'react-native';
import AppImage from '../feed/carousel/CarouselImage';
import { FontAwesome5 } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import AppText from '../AppText';
import TruncatedText from '../TruncatedText';
const Podium = ({ data = [], loading }) => {
    console.log('Data Gotten :', data)
    return (
        <>
            {!loading && data.length >= 1 && (<View style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'flex-end',
                paddingVertical: 16,
                paddingHorizontal: 16,
            }}>
                {data.length >= 2 && <View style={styles.leaderContainer}>
                    <View style={{
                        flexDirection: 'row'
                    }}>
                        <Entypo name="star" size={16} color="#7338D4" style={{
                            position: 'absolute',
                            top: 5,
                            left: -16
                        }} />

                        <Entypo name="star" size={16} color="#7338D4" style={{
                            marginBottom: 5,
                            top: 5,
                            left: 16
                        }} />

                    </View>
                    <AppImage
                        isProfile={true}
                        uri={data[1].user_id.profileImage}
                        size={50}
                    />
                    <TruncatedText style={styles.leaderText} text={data[1].user_id.fullname} />
                    <AppText style={styles.leaderPoints}>{data[1].count} Points</AppText>
                </View>
                }
                {
                    data.length <= 1 && (<View style={styles.loadingcontainer}>
                        <View style={styles.loadingAvatar}></View>
                        <View style={styles.skeletonText}></View>
                        <View style={styles.skeletonText}></View>
                    </View>)
                }
                <View style={styles.leaderContainer}>
                    <FontAwesome5 name="crown" size={24} color="#D8AC69" style={{
                        marginBottom: 5,
                    }} />
                    <AppImage
                        isProfile={true}
                        uri={data[0].user_id.profileImage}
                        size={90}
                    />
                    <TruncatedText style={styles.leaderText} text={data[0].user_id.fullname} />
                    <AppText style={styles.leaderPoints}>{data[0].count} Points</AppText>
                </View>
                {
                    data.length <= 2 && (<View style={styles.loadingcontainer}>
                        <View style={styles.loadingAvatar}></View>
                        <View style={styles.skeletonText}></View>
                        <View style={styles.skeletonText}></View>
                    </View>)
                }
                {data.length >= 3 && <View style={styles.leaderContainer}>
                    <View style={{
                        flexDirection: 'row'
                    }}>
                        <Entypo name="star" size={16} color="#7338D4" style={{
                            position: 'absolute',
                            top: 16,
                            left: -26
                        }} />
                        <Entypo name="star" size={16} color="#7338D4" style={{
                            marginBottom: 5,
                            top: 2,
                            left: 5
                        }} />
                        <Entypo name="star" size={16} color="#7338D4" style={{
                            marginBottom: 5,
                            top: 16,
                            left: 24
                        }} />

                    </View>
                    <AppImage
                        isProfile={true}
                        uri={data[2].user_id.profileImage}
                        size={50}
                    />
                    <TruncatedText style={styles.leaderText} text={data[2].user_id.fullname} />
                    <AppText style={styles.leaderPoints}>{data[2].count} Points</AppText>
                </View>}
            </View>)}

            {(loading || data.length < 1) && <View style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'flex-end',
                paddingVertical: 16,
                paddingHorizontal: 16,
            }}>
                <View style={styles.loadingcontainer}>
                    <View style={styles.loadingAvatar}></View>
                    <View style={styles.skeletonText}></View>
                    <View style={styles.skeletonText}></View>
                </View>
                <View style={styles.loadingcontainer}>
                    <FontAwesome5 name="crown" size={24} color="#E1E9EE" style={{
                        marginBottom: 5,
                    }} />
                    <View style={styles.loadingAvatar}></View>
                    <View style={styles.skeletonText}></View>
                    <View style={styles.skeletonText}></View>
                </View>
                <View style={styles.loadingcontainer}>
                    <View style={styles.loadingAvatar}></View>
                    <View style={styles.skeletonText}></View>
                    <View style={styles.skeletonText}></View>
                </View>
            </View>}
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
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

export default Podium;