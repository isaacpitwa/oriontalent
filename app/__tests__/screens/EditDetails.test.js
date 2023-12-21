import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import EditDetails from '../../screens/EditDetails';
import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");

describe('EditDetails', () => {
    it('renders without crashing', () => {
        render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><EditDetails /></AuthContext.Provider>);
    });

    // it('navigates back when the form is submitted', () => {
    //     const mockNavigation = { goBack: jest.fn() };
    //     const { getByTestId } = render(
    //         <AuthContext.Provider value={{ isCreator: true, user: {} }}>
    //             <EditDetails navigation={mockNavigation} />
    //         </AuthContext.Provider>);
    //     const submitButton = getByTestId('submit-button');

    //     act(() => {
    //         fireEvent.press(submitButton);
    //     });

    //     expect(mockNavigation.goBack).toHaveBeenCalledTimes(0);
    // });
    // it('navigates back when the form is submitted', () => {
    //     const mockNavigation = { goBack: jest.fn() };
    //     const { getByTestId } = render(
    //         <AuthContext.Provider value={{ isCreator: true, user: {} }}>
    //             <EditDetails navigation={mockNavigation} />
    //         </AuthContext.Provider>);
    //     const submitButton = getByTestId('submit-button');

    //     act(() => {
    //         fireEvent.press(submitButton);
    //     });

    //     expect(mockNavigation.goBack).toHaveBeenCalledTimes(0);
    // });
});
