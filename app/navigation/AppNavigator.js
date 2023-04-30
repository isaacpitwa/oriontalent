import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import FeedScreen from "../screens/FeedScreen";
import ProfileScreen from "../screens/ProfileScreen";
import test from "../screens/testScreen";

const Tab = createBottomTabNavigator();

const AppNavigator = () => (
    <Tab.Navigator>
        <Tab.Screen
            name="Feed"
            component={FeedScreen}
            options={{
                headerShown: false,
                tabBarIcon: ({ size, color }) => (
                    <MaterialCommunityIcons name="home" size={size} color={color} />
                ),
            }}
        />
        <Tab.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
                headerShown: false,
                tabBarIcon: ({ size, color }) => (
                    <MaterialCommunityIcons name="account" size={size} color={color} />
                ),
            }}
        />
        <Tab.Screen
            name="Test"
            component={test}
            options={{
                headerShown: false,
                tabBarIcon: ({ size, color }) => (
                    <MaterialCommunityIcons name="account" size={size} color={color} />
                ),
            }}
        />

    </Tab.Navigator>
);

export default AppNavigator;