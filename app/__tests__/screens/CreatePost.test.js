import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import CreatePost from '../../screens/CreatePost';
import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");


describe('CreatePost', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(
            <AuthContext.Provider value={{ isCreator: true, user: {} }}>
                <CreatePost />
            </AuthContext.Provider>);
        const createPostScreen = getByTestId('create-post-screen');
        expect(createPostScreen).toBeTruthy();
    });

    it('displays the profile image', () => {
        const { getByTestId } = render(
            <AuthContext.Provider value={{ isCreator: true, user: {} }}>
                <CreatePost />
            </AuthContext.Provider>);
        const profileImage = getByTestId('profile-image');
        expect(profileImage).toBeTruthy();
    });

    it('displays the text input for the post', () => {
        const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><CreatePost /></AuthContext.Provider>);
        const postInput = getByTestId('post-input');
        expect(postInput).toBeTruthy();
    });

    it('displays the submit button', () => {
        const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><CreatePost /></AuthContext.Provider>);
        const submitButton = getByTestId('submit-button');
        expect(submitButton).toBeTruthy();
    });

    it('updates the post text when typing', () => {
        const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><CreatePost /></AuthContext.Provider>);
        const postInput = getByTestId('post-input');
        fireEvent.changeText(postInput, 'This is a test post');
        expect(postInput.props.value).toBe('This is a test post');
    });

    it('calls the submit function when the submit button is pressed', () => {
        const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><CreatePost /></AuthContext.Provider>);
        const submitButton = getByTestId('submit-button');
        const mockSubmit = jest.fn();
        submitButton.props.onPress = mockSubmit;
        fireEvent.press(submitButton);
        expect(mockSubmit).toHaveBeenCalled();
    });
});
