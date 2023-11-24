import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import RequestRecoveryDigits from '../../screens/RequestRecoveryDigits';


describe('RequestRecoveryDigits', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<RequestRecoveryDigits />);
        const container = getByTestId('container');

        expect(container).toBeTruthy();
    });

});
