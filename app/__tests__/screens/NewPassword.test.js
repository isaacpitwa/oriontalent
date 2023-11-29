import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import NewPassword from '../../screens/NewPassword';
import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");

describe('NewPassword', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><NewPassword  route={{params:{}}}/></AuthContext.Provider>);
        const container = getByTestId('new-password-container');
        expect(container).toBeTruthy();
    });
});
