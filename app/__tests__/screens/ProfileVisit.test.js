import React from 'react';
import { render } from '@testing-library/react-native';
import ProfileVisit from '../../screens/profileVisit/ProfileVisit';
import AuthContext from '../../../app/auth/context';

jest.mock("../../../app/auth/context");

describe('ProfileVisit', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><ProfileVisit route={{ params: { data: { _id: 1, skill_categories: [], fullname: 'John Doe', location: 'Sydney, AU' } } }} /></AuthContext.Provider>);
        const container = getByTestId('profile-visit-container');
        expect(container).toBeTruthy();
    });

    // it('displays the user details', () => {
    //     const { getByText } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><ProfileVisit route={{ params: { data: { _id: 1, skill_categories: [], fullname: 'John Doe', location: 'Sydney, AU' } } }} /></AuthContext.Provider>);
    //     const name = getByText('John Doe');
    //     const location = getByText('Sydney, AU');
    //     expect(name).toBeTruthy();
    //     expect(location).toBeTruthy();
    // });
    // it('displays the user categories', () => {
    //     const { getByText } = render(<AuthContext.Provider value={{ isCreator: true, user: {} }}><ProfileVisit route={{ params: { data: { _id: 1, skill_categories: ['Category 1', 'Category 2'], fullname: 'John Doe', location: 'Sydney, AU' } } }} /></AuthContext.Provider>);
    //     const category1 = getByText('Category 1');
    //     const category2 = getByText('Category 2');
    //     expect(category1).toBeTruthy();
    //     expect(category2).toBeTruthy();
    // });

});
