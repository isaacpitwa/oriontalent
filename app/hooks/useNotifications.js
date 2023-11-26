import { useState, useEffect, useContext } from 'react';
import * as Notifications from 'expo-notifications';
import expoPushTokenApi from '../api/expoPushToken';
import navigation from '../navigation/rootnavigation';
import AuthContext from '../auth/context';
import notificationsApi from '../api/notifications';

const useNotifications = () => {
  const [notificationReceived, setNotificationReceived] = useState(false);
  const [notificationsList, setNotificationsList] = useState([]);
  const { isCreator } = useContext(AuthContext);

  useEffect(() => {
    registerForPushNotifications();

    const notificationResponseListener = Notifications.addNotificationResponseReceivedListener(notification => {
      console.log(JSON.stringify(notification));
      navigation.navigate('Notifications');
    });

    const notificationReceivedListener = Notifications.addNotificationReceivedListener(() => {
      setNotificationReceived(true);
    });

    return () => {
      Notifications.removeNotificationSubscription(notificationResponseListener);
      Notifications.removeNotificationSubscription(notificationReceivedListener);
    };
  }, []);

  const registerForPushNotifications = async () => {
    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== 'granted') {
        return;
      }
      const token = await Notifications.getExpoPushTokenAsync();
      console.log(token);
      expoPushTokenApi.registerPushToken(token.data);
    } catch (error) {
      console.log("Error getting a push token", error);
    }
  };

  const fetchAllNotifications = async (user) => {
    try {
        console.log("user", user);
      const { data } = await notificationsApi.getNotifications(user);
      console.log("data", data);
      return data;
    } catch (error) {
      console.log("Error getting notifications", error);
    }
  };

  const resetNotification = () => {
    setNotificationReceived(false);
  };

  return { notificationReceived, isCreator, resetNotification, fetchAllNotifications };
};

export default useNotifications;
