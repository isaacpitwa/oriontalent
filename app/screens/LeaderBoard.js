import React from 'react';
import { SafeAreaView, Text, View, StyleSheet, FlatList } from 'react-native';
import AppImage from '../components/feed/carousel/CarouselImage';
import useAuth from '../auth/useAuth';
import { FontAwesome5 } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { Divider } from 'react-native-paper';

const LeaderBoard = () => {
    const { user } = useAuth();

    return (
        <SafeAreaView>
            {/* <View style={styles.header}>
                <Text style={styles.headerText}>Leader board</Text>
            </View> */}
            <View style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'flex-end',
                paddingVertical: 16,
                paddingHorizontal: 16,
            }}>
                <View style={styles.leaderContainer}>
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
                        uri={`https://randomuser.me/api/portraits/men/2.jpg`}
                        size={50}
                    />
                    <Text style={styles.leaderText}>Thomas Duw</Text>
                    <Text style={styles.leaderPoints}>3350 Points</Text>
                </View>
                <View style={styles.leaderContainer}>
                    <FontAwesome5 name="crown" size={24} color="#D8AC69" style={{
                        marginBottom: 5,
                    }} />
                    <AppImage
                        isProfile={true}
                        uri={`https://randomuser.me/api/portraits/men/1.jpg`}
                        size={90}
                    />
                    <Text style={styles.leaderText}>Mike Grah</Text>
                    <Text style={styles.leaderPoints}>3450 Points</Text>
                </View>
                <View style={styles.leaderContainer}>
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
                        uri={`https://randomuser.me/api/portraits/women/3.jpg`}
                        size={50}
                    />
                    <Text style={styles.leaderText}>Julia Walkers</Text>
                    <Text style={styles.leaderPoints}>2920 Points</Text>
                </View>
            </View>
            <FlatList
                data={[
                    { name: 'Mike Grah', username: 'mikegrah', points: 3450, uri: `https://randomuser.me/api/portraits/men/1.jpg` },
                    { name: 'Thomas Duw', username: 'thomas57', points: 3350, uri: `https://randomuser.me/api/portraits/men/2.jpg` },
                    { name: 'Julia Walkers', username: 'juliaW67', points: 2920, uri: `https://randomuser.me/api/portraits/women/3.jpg` },
                    { name: 'John Doe', username: 'johndoe', points: 2500, uri: `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 100)}.jpg` },
                    { name: 'Jane Smith', username: 'janesmith', points: 2200, uri: `https://randomuser.me/api/portraits/women/${Math.floor(Math.random() * 100)}.jpg` },
                    { name: 'Michael Johnson', username: 'michaeljohnson', points: 2000, uri: `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 100)}.jpg` },
                    { name: 'Emily Davis', username: 'emilydavis', points: 1800, uri: `https://randomuser.me/api/portraits/women/${Math.floor(Math.random() * 100)}.jpg` },
                    { name: 'David Wilson', username: 'davidwilson', points: 1600, uri: `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 100)}.jpg` },
                    { name: 'Olivia Martinez', username: 'oliviamartinez', points: 1400, uri: `https://randomuser.me/api/portraits/women/${Math.floor(Math.random() * 100)}.jpg` },
                    { name: 'James Anderson', username: 'jamesanderson', points: 1200, uri: `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 100)}.jpg` },
                    { name: 'Sophia Taylor', username: 'sophiataylor', points: 1000, uri: `https://randomuser.me/api/portraits/women/${Math.floor(Math.random() * 100)}.jpg` },
                ]}
                keyExtractor={(item) => item.username}
                renderItem={({ item, index }) => (
                    <View style={styles.userContainer}>
                        <Text>{index + 1}</Text>
                        <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            flex: 1,
                            marginLeft:8,
                        }}>
                            <AppImage
                                isProfile={true}
                                uri={item.uri}
                                size={36}
                            />
                            <View style={{
                                marginLeft: 8
                            }}>
                                <Text style={styles.leaderText}>{item.name}</Text>
                                <Text style={styles.usernameText}>@{item.username}</Text>
                            </View>
                        </View>
                        <Text style={styles.leaderPoints}>{item.points} Points</Text>
                    </View>
                )}
                ItemSeparatorComponent={() => (<Divider
                    style={{
                        backgroundColor: '#D3D3D3',
                        marginHorizontal: 20
                    }}
                />)}
            />
        </SafeAreaView>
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
        marginTop: 4,
    }
});

export default LeaderBoard;