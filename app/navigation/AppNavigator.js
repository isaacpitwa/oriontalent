import React, { useContext, useEffect, useState } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import CreatePost from "../screens/CreatePost";
import ProfileNavigation from "./ProfileNavigation";
import ProfileVisitNavigator from "./ProfileVisitNavigator";
import NotificationsScreen from "../screens/Notifications";

import useNotifications from "../hooks/useNotifications";
import colours from "../config/colours";
import LeaderBoard from "../screens/LeaderBoard";

const Tab = createBottomTabNavigator();
const AppNavigator = () => {

    const { notificationReceived, isCreator, resetNotification } = useNotifications();
    console.log("AppNavigator: notificationReceived", notificationReceived);
    return (
        <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarInactiveTintColor: "#484d6c",
          tabBarActiveTintColor: "#1492FC"
        })}>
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
                    ),
                
                }}
            />
            {/* <Tab.Screen
                name="Leaderboard"
                component={LeaderBoard}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ size, color }) => (
                        <MaterialCommunityIcons name="lightning-bolt" size={size} color={color} />
                    ),
                    tabBarButton: (props) => (
                        <TouchableOpacity
                            {...props}
                            onPress={() => {
                                props.onPress();
                            }}
                        />
                    ),
                    unmountOnBlur: true
                }}
            /> */}
            {
                isCreator &&
                <Tab.Screen
                    name="Post"
                    component={CreatePost}
            
                    options={{
                        headerShown: false,
                        tabBarIcon: ({ size, color, focused }) => (
                            <MaterialCommunityIcons name="loupe" size={size} color={color} />
                        ),
                        tabBarButton: (props) => (
                            <TouchableOpacity
                                {...props}
                                onPress={() => {
                                    props.onPress();
                                }}
                            />
                        ),
                    
                    }}
                />
            }
            <Tab.Screen
                name="Account"
                component={ProfileNavigation} // instead of Profile screen this should be a stack navigator
                options={{
                    headerShown: false,
                    tabBarIcon: ({ size, color, focused }) => (
                        <MaterialCommunityIcons name={focused? "account": 'account-outline'} size={size} color={color} />
                    ),
                    tabBarButton: (props) => (
                        <TouchableOpacity
                            {...props}
                            onPress={() => {
                                props.onPress();
                            }}
                        />
                    ),
                    unmountOnBlur: true
                }}
                
            />
            <Tab.Screen
                name="Notifications"
                component={NotificationsScreen}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ size, color, focused }) => {
                        let iconColor = notificationReceived ? colours.purpleShade : color;
                        return (
                            <MaterialCommunityIcons
                                name={focused ? "bell" : "bell-outline"}
                                size={size}
                                color={iconColor} />
                        )
                    },
                    tabBarButton: (props) => (
                        <TouchableOpacity
                            {...props}
                            onPress={() => {
                                resetNotification();
                                props.onPress();
                            }}
                        />
                    ),
                    unmountOnBlur: true //Enable this to unmount the screen when it is not in focus
                }}
            />

        </Tab.Navigator>
    )
};

export default AppNavigator;