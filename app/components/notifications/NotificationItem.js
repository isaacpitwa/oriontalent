import { MaterialCommunityIcons } from "@expo/vector-icons";
import { View, Text, StyleSheet } from "react-native";
import AppText from "../AppText";
import moment from "moment";

const notification_iconTypes = {
    "NEW_COMMENT": "comment",  // Correct icon name
    "NEW_LIKE": "hexagram",    // Correct icon name
    "NEW_FOLLOWER": "account-plus",
    // Add other types as needed
};

function NotificationItem({
    notification_text, 
    notification_type,
    notification_data,
    isRead,
}){
    const iconName = notification_iconTypes[notification_type] || "alert";  // Default icon
    const formattedDate = moment(notification_data).format('MMMM Do YYYY, h:mm:ss a');

    return (
        <View style={styles.container}>
            <View style={styles.iconAndText}>
                <MaterialCommunityIcons name={iconName} size={20} style={styles.notification_icon} />
                <AppText style={styles.notification}>{notification_text}</AppText>
            </View>
            <AppText style={styles.date}>{formattedDate}</AppText>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'flex-start',
        margin: 10,
        borderRadius: 10,
        width: '100%',
    },
    iconAndText: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
    },
    notification_icon: {
        marginRight: 5,
    },
    notification: {
        flex: 1, // Allows text to take up remaining space
        marginLeft: 5,
    },
    date: {
        fontSize: 12, // Smaller font size for the date
        alignSelf: 'flex-start', // Align to bottom left
        marginTop: 5,
    }
});

export default NotificationItem;