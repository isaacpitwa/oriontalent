import React, { useContext } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import FeedScreen from "../screens/FeedScreen";
import ProfileScreen from "../screens/ProfileScreen";
import CreatePost from "../screens/CreatePost";
const Tab = createBottomTabNavigator();
import AuthContext from "../auth/context";

const AppNavigator = () => {
    const { isCreator } = useContext(AuthContext);

    return (
    <Tab.Navigator>
        <Tab.Screen
            name="Feed"
            component={FeedScreen}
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
            component={ProfileScreen}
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