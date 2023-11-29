import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SettingsScreen from '../../screens/Settings';
import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");

describe('SettingsScreen', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {skill_categories: []} }}><SettingsScreen /></AuthContext.Provider>);
        const container = getByTestId('settings-screen-container');

        expect(container).toBeTruthy();
    });

    it('navigates to the correct screen when a menu item is pressed', () => {
        const navigationMock = {
            navigate: jest.fn(),
        };

        const { getByText } = render(<AuthContext.Provider value={{ isCreator: true, user: {skill_categories: []} }}><SettingsScreen navigation={navigationMock} /></AuthContext.Provider>);
        const menuItem = getByText('Edit Details');

        fireEvent.press(menuItem);

        expect(navigationMock.navigate).toHaveBeenCalledWith('EditDetails', {"pageName": "Edit Details"});
    });
});
