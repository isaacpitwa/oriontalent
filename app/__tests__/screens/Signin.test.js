import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Signin from '../../screens/Signin';
import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");
describe('Signin', () => {
    it('renders the Signin screen correctly', () => {
        const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: false, user:null }}><Signin /></AuthContext.Provider>);
        
        // Assert that the necessary components are rendered
        expect(getByTestId('logo')).toBeTruthy();
        expect(getByTestId('form')).toBeTruthy();
        expect(getByTestId('submit-button')).toBeTruthy();
    });
});
    