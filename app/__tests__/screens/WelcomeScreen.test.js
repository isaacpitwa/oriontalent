import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import WelcomeScreen from '../../screens/WelcomeScreen';

describe('WelcomeScreen', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<WelcomeScreen />);
        const logo = getByTestId('logo');
        const tagline = getByTestId('tagline');
        const appButton = getByTestId('signin-button');
        const paperButton = getByTestId('signup-button');

        expect(logo).toBeTruthy();
        expect(tagline).toBeTruthy();
        expect(appButton).toBeTruthy();
        expect(paperButton).toBeTruthy();
    });

    it('navigates to the next screen when app button is pressed', () => {
        const navigationMock = {
            navigate: jest.fn(),
        };

        const { getByTestId } = render(<WelcomeScreen navigation={navigationMock} />);
        const appButton = getByTestId('signin-button');

        fireEvent.press(appButton);

        expect(navigationMock.navigate).toHaveBeenCalledWith('Signin');
    });

    it('navigates to the next screen when paper button is pressed', () => {
        const navigationMock = {
            navigate: jest.fn(),
        };

        const { getByTestId } = render(<WelcomeScreen navigation={navigationMock} />);
        const paperButton = getByTestId('signup-button');

        fireEvent.press(paperButton);

        expect(navigationMock.navigate).toHaveBeenCalledWith('Signup');
    });
});
