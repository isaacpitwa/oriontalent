import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import AppChip from '../../components/AppChip';

describe('AppChip', () => {
    it('renders correctly with title', () => {
        const { getByText } = render(<AppChip title="Test Chip" />);
        const chipTitle = getByText('Test Chip');
        expect(chipTitle).toBeTruthy();
    });

    it('calls onPressClose when close button is pressed', () => {
        const onPressClose = jest.fn();
        const { getByTestId } = render(
            <AppChip title="Test Chip" onPressClose={onPressClose} closable={true} />
        );
        const closeButton = getByTestId('close-button');
        fireEvent.press(closeButton);
        expect(onPressClose).toHaveBeenCalled();
    });

});
