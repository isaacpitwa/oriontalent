import React, { useEffect } from 'react';
import { SafeAreaView, Text, StyleSheet, FlatList } from 'react-native';
import useAuth from '../auth/useAuth';
import { Divider } from 'react-native-paper';
import LeaderboardApi from '../api/leaderboard';
import useApi from '../hooks/useApi';
import Podium from '../components/leaderboard/podium';
import ContenderSkeleton from '../components/leaderboard/contenderSkeleton';
import Contender from '../components/leaderboard/contender';
import ConfettiCannon from 'react-native-confetti-cannon';

const LeaderBoard = () => {
    const { user } = useAuth();
    const { data, error, loading, request: fetchLeaderboard } = useApi(LeaderboardApi.getLeaderboard);
    let explosion = null;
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
            {/* If User is Leading the board show Cannon */}
            { !loading && data && data.length > 0 && data[0].user_id._id === user._id && 
                <ConfettiCannon
                 count={200} 
                 origin={{x: -10, y: 0}} 
                 autoStartDelay={10}
                 fallSpeed={5000}
                 explosionSpeed={1000}
                 />
            }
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