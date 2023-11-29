import React from 'react';
import { render } from '@testing-library/react-native';
import PostDetails from '../../../screens/profileVisit/PostDetails';

describe('PostDetails', () => {

    it('renders without crashing', () => {
        render(<PostDetails route={{params:{data:{ author: {},post:{}}}}} />);
    });
});
