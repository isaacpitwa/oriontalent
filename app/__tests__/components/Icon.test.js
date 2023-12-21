import React from 'react';
import { render } from '@testing-library/react-native';
import Icon from '../../components/Icon';

describe('Icon', () => {
    it('renders correctly with a valid icon source', () => {
        const { getByTestId } = render(<Icon name="star" />);
        const icon = getByTestId('icon');
        expect(icon).toBeTruthy();
    });

    it('renders correctly with an invalid icon source', () => {
        const { getByTestId } = render(<Icon name={null} />);
        const icon = getByTestId('icon');
        expect(icon).toBeTruthy();
    });

});
