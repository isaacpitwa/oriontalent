import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import EditProfileImage from '../../screens/EditProfileImage';
import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");
describe('EditProfileImage', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><EditProfileImage /></AuthContext.Provider>);
        const container = getByTestId('edit-profile-image-container');
        expect(container).toBeTruthy();
    });

    // it('displays the profile image', () => {
    //     const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><EditProfileImage /></AuthContext.Provider>);
    //     const profileImage = getByTestId('profile-image-edit');
    //     expect(profileImage).toBeTruthy();
    // });

    // it('updates the profile image on submit', () => {
    //     const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><EditProfileImage /></AuthContext.Provider>);
    //     const submitButton = getByTestId('submit-button');
    //     fireEvent.press(submitButton);
    // });
});
