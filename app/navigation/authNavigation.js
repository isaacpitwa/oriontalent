import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack"

import WelcomeScreen from "../screens/WelcomeScreen";
import Signin from "../screens/Signin";
import SignupFirst from "../screens/SignupFirst";
import SignupSecond from "../screens/SignupSecond";
import RequestRecoveryDigits from "../screens/RequestRecoveryDigits";
import RecoveryDigits from "../screens/RecoveryDigits";
import NewPassword from "../screens/NewPassword";

const Stack = createNativeStackNavigator();

const AuthNavigator = () => (
    <Stack.Navigator screenOptions={{headerShown: false}} >
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Signin" component={Signin} />
        <Stack.Screen name="Signup" component={SignupFirst} />
        <Stack.Screen name="SignupSecond" component={SignupSecond} options={() => ({title : "Let's pick your interests"})}/>
        <Stack.Screen name="RequestRecoveryDigits" component={RequestRecoveryDigits}/>
        <Stack.Screen name="RecoveryDigits" component={RecoveryDigits}/>
        <Stack.Screen name="SetNewPassword" component={NewPassword}/>
    </Stack.Navigator>
);

export default AuthNavigator;
