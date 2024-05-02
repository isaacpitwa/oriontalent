import React, { useEffect } from 'react';
import { SafeAreaView, Text, StyleSheet, FlatList } from 'react-native';
import useAuth from '../auth/useAuth';
import { Divider } from 'react-native-paper';
import LeaderboardApi from '../api/leaderboard';
import useApi from '../hooks/useApi';
import Podium from '../components/leaderboard/podium';
import ContenderSkeleton from '../components/leaderboard/contenderSkeleton';
import Contender from '../components/leaderboard/contender';

const LeaderBoard = () => {
    const { user } = useAuth();
    const { data, error, loading, request: fetchLeaderboard } = useApi(LeaderboardApi.getLeaderboard);
    useEffect(() => {
        fetchLeaderboard();
    }, []);
    return (
        <SafeAreaView>
            <Podium loading={loading} data={data} />
            {!loading && data && <FlatList
                data={data.slice(3)}
                keyExtractor={(item) => item.username}
                renderItem={({ item, index }) => <Contender contender={item} key={item._id}  index={index}/>}
                ItemSeparatorComponent={() => (<Divider style={styles.divider}/>)}
                ListEmptyComponent={<Text style={{ textAlign: 'center' }}>No users available</Text>}
            />}

            {loading && <FlatList
                data={Array(7).fill(1)}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item, index }) => (<ContenderSkeleton key={index}/>)}
                ItemSeparatorComponent={() => (<Divider style={styles.divider}/>)}
            />}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    divider: {
        backgroundColor: '#D3D3D3',
        marginHorizontal: 20
    }
});

export default LeaderBoard;