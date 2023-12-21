import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import AppChip from '../../components/AppChip';

describe('AppChip', () => {
    it('renders correctly with title', () => {
        const { getByText } = render(<AppChip title="Test Chip" />);
        const chipTitle = getByText('Test Chip');
        expect(chipTitle).toBeTruthy();
    });
});
