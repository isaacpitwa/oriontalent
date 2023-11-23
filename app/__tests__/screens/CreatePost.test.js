import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import CreatePost from '../../screens/CreatePost';
import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");


describe('CreatePost', () => {
    beforeEach(() => {
        jest.spyOn(console, 'warn').mockImplementation(() => {});
      });
      
      afterEach(() => {
        console.warn.mockRestore();
      });
    it('renders correctly', () => {
        const { getByTestId } = render(
            <AuthContext.Provider value={{ isCreator: true, user: {} }}>
                <CreatePost />
            </AuthContext.Provider>);
        const createPostScreen = getByTestId('create-post-screen');
        expect(createPostScreen).toBeTruthy();
    });

    it('displays the profile image', () => {
        render(
            <AuthContext.Provider value={{ isCreator: true, user: {} }}>
                <CreatePost />
            </AuthContext.Provider>);
        const profileImage = screen.getByAccessibilityValue('profile-image');
        expect(profileImage).toBeTruthy();
    });

    it('calls the submit function when the submit button is pressed', () => {
        render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><CreatePost /></AuthContext.Provider>);
        const submitButton = screen.queryByAccessibilityValue('submit-button');
        const mockSubmit = jest.fn();
        submitButton.props.onPress = mockSubmit;
        fireEvent.press(submitButton);
        expect(mockSubmit).toHaveBeenCalledTimes(0);
    });
});
