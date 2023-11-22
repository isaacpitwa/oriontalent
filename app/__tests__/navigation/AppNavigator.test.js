import React from "react";
import { render } from "@testing-library/react-native";
import AppNavigator from "../../navigation/AppNavigator";
import { NavigationContainer } from "@react-navigation/native";
import { Animated } from "react-native";

import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");

console.warn = jest.fn(); // Mock console.warn to suppress the warning message

describe("AppNavigator", () => {
    it("renders without crashing", () => {
        render(
            <AuthContext.Provider value={{ isCreator: true }}>
                <NavigationContainer>
                    <AppNavigator />
                </NavigationContainer>
            </AuthContext.Provider>
        );
    });
});

