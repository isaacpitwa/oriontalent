import React, { useContext, useEffect, useState } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
<<<<<<< HEAD

import FeedScreen from "../screens/FeedScreen";
=======
import { TouchableOpacity } from "react-native";
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
import CreatePost from "../screens/CreatePost";
import ProfileNavigation from "./ProfileNavigation";
import ProfileVisitNavigator from "./ProfileVisitNavigator";
import NotificationsScreen from "../screens/Notifications";

import useNotifications from "../hooks/useNotifications";
import colours from "../config/colours";

const Tab = createBottomTabNavigator();
<<<<<<< HEAD
import AuthContext from "../auth/context";
import ProfileNavigation from "./ProfileNavigation";
import ProfileVisitNavigator from "./ProfileVisitNavigator";
=======

>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
const AppNavigator = () => {

    const { notificationReceived, isCreator, resetNotification } = useNotifications();
    console.log("AppNavigator: notificationReceived", notificationReceived);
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
                tabBarButton: (props) => (
                    <TouchableOpacity
                        {...props}
                        onPress={() => {
                            props.onPress();
                        }}
                    />
                )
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
                    tabBarButton: (props) => (
                        <TouchableOpacity
                            {...props}
                            onPress={() => {
                                props.onPress();
                            }}
                        />
                    )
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
                tabBarButton: (props) => (
                    <TouchableOpacity
                        {...props}
                        onPress={() => {
                            props.onPress();
                        }}
                    />
                )
            }}
        />
        <Tab.Screen 
            name="Notifications"
            component={NotificationsScreen}
            options={{
                headerShown: false,
                tabBarIcon: ({ size, color }) => {
                    let iconColor = notificationReceived ? colours.purpleShade : color;
                    return (
                    <MaterialCommunityIcons 
                        name="bell" 
                        size={size} 
                        color={iconColor}  />
                )},
                tabBarButton: (props) => (
                    <TouchableOpacity
                        {...props}
                        onPress={() => {
                            resetNotification();
                            props.onPress();
                        }}
                    />
                )
            }}
        />

    </Tab.Navigator>
)};

export default AppNavigator;