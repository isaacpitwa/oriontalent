import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ProfileScreen from '../../screens/ProfileScreen';
import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");
describe('ProfileScreen', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {skill_categories: []} }}><ProfileScreen /></AuthContext.Provider>);
        const container = getByTestId('profile-screen-container');
        expect(container).toBeTruthy();
    });
});
