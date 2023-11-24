import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import RecoveryDigits from '../../screens/RecoveryDigits';

describe('RecoveryDigits', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<RecoveryDigits route={{params:{data:{}}}} />);
        const container = getByTestId('recovery-digits-container');
        expect(container).toBeTruthy();
    });

    // Add more tests as needed...
});
