import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native'

import useNotifications from '../hooks/useNotifications';
import useAuth from '../auth/useAuth';
import Screen from '../components/Screen';
import NotificationsList from '../components/notifications/NotificationsList';
function Notifications() {
    const { user } = useAuth();    

    return (
        <Screen style={styles.container}>
            <Text style={styles.header}>Notifications</Text>
            <NotificationsList user={user} />
        </Screen>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        padding: 10,
        backgroundColor: '#f8f8f8', // Or any other color
    }
});

export default Notifications;