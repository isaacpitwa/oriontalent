import { useEffect, useState } from "react";
import NotificationItem from "./NotificationItem";
import { FlatList, StyleSheet, Text, View } from "react-native";
import useNotifications from "../../hooks/useNotifications";

function NotificationsList({ user }) {
    const { fetchAllNotifications } = useNotifications();
    const [notifications, setNotifications] = useState([]);
    const [isLoading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        const fetchStuff = async () => {
            let notificationData = await fetchAllNotifications(user);
            setNotifications(notificationData.notifications || []);
            setLoading(false);
        };
        fetchStuff();
    }, [user]);

    return (
        <>
            {!isLoading && <FlatList
                data={notifications}
                keyExtractor={(notification) => notification._id.toString()}
                ListHeaderComponent={<Text style={styles.header}>Notifications</Text>}
                renderItem={({ item }) => (
                    <NotificationItem
                        notification_text={item.notification_text}
                        notification_type={item.notification_type}
                        notification_date={item.createdAt}
                        isRead={item.isRead}
                    />
                )}
                ListEmptyComponent={<Text style={{ textAlign: 'center' }}>No notifications available</Text>}
                style={styles.container}
            />}
            {isLoading && <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading...</Text>
            </View>}
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
    },
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        padding: 10,
        backgroundColor: '#f8f8f8', // Or any other color
    }
});

export default NotificationsList;
