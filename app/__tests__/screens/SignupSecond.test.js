import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SignupSecond from '../../screens/SignupSecond';
import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");

describe('SignupSecond', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><SignupSecond  route={{params:{}}}/></AuthContext.Provider>);
        const screenContainer = getByTestId('screen-container');

        expect(screenContainer).toBeTruthy();
    });

    // it('displays the correct button text', () => {
    //     const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><SignupSecond  route={{params:{}}}/></AuthContext.Provider>);
    //     const button = getByTestId('create-profile-btn');

    //     expect(button).toBeTruthy();
    // });

    // it('navigates to the next screen when the button is pressed', () => {
    //     const navigationMock = {
    //         navigate: jest.fn(),
    //     };

    //     const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><SignupSecond navigation={navigationMock}  route={{params:{}}} /></AuthContext.Provider>);
    //     const button = getByTestId('create-profile-btn');

    //     fireEvent.press(button);

    //     expect(navigationMock.navigate).toHaveBeenCalledWith('NextScreen');
    // });
});
