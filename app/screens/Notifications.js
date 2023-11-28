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
            <NotificationsList user={user} />
        </Screen>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
});

export default Notifications;