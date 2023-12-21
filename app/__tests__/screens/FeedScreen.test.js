import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import FeedScreen from '../../screens/FeedScreen';
import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");

describe('FeedScreen', () => {
    it('renders correctly', () => {
        const { getByTestId } = render( <AuthContext.Provider value={{ isCreator: true, user: {} }}><FeedScreen /></AuthContext.Provider>);
        const feedScreen = getByTestId('feed-screen');
        expect(feedScreen).toBeTruthy();
    });
});
