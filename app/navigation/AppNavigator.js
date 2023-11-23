import React, { useContext, useEffect } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import CreatePost from "../screens/CreatePost";
const Tab = createBottomTabNavigator();
import AuthContext from "../auth/context";
import ProfileNavigation from "./ProfileNavigation";
import ProfileVisitNavigator from "./ProfileVisitNavigator";

import * as Notifications from 'expo-notifications';


const AppNavigator = () => {
    const { isCreator } = useContext(AuthContext);

    useEffect(() => {
        registerForPushNotifications();
    },[])

    const registerForPushNotifications = async () => {
        try{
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
        } catch(error){
            console.log("Error getting a push token", error);
        }
    }

    return (
    <Tab.Navigator>
        <Tab.Screen
            name="Feed"
            component={ProfileVisitNavigator}
            options={{
                headerShown: false,
                tabBarIcon: ({ size, color }) => (
                    <MaterialCommunityIcons name="rss" size={size} color={color} />
                ),
            }}
        />
        {
            isCreator &&
            <Tab.Screen
                name="Post"
                component={CreatePost}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ size, color }) => (
                        <MaterialCommunityIcons name="loupe" size={size} color={color} />
                    ),
                }}
            />
        }
        <Tab.Screen
            name="Account"
            component={ProfileNavigation} // instead of Profile screen this should be a stack navigator
            options={{
                headerShown: false,
                tabBarIcon: ({ size, color }) => (
                    <MaterialCommunityIcons name="account" size={size} color={color} />
                ),
            }}
        />

    </Tab.Navigator>
)};

export default AppNavigator;