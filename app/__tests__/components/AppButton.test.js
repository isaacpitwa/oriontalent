import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import AppButton from '../../components/AppButton';

describe('AppButton', () => {
    it('renders correctly with default props', () => {
        const { getByText } = render(<AppButton title="Press me" />);
        const button = getByText('Press me');
        expect(button).toBeTruthy();
    });

    it('calls onPress function when pressed', () => {
        const onPressMock = jest.fn();
        const { getByText } = render(<AppButton title="Press me" onPress={onPressMock} />);
        const button = getByText('Press me');
        fireEvent.press(button);
        expect(onPressMock).toHaveBeenCalled();
    });

    it('renders with selected style when selected prop is true', () => {
        const { getByText } = render(<AppButton title="Press me" selected />);
        const button = getByText('Press me');
        expect(button.props.style).toContainEqual({ backgroundColor: colours.primaryColour });
    });

    it('renders with disabled style when disabled prop is true', () => {
        const { getByText } = render(<AppButton title="Press me" disabled />);
        const button = getByText('Press me');
        expect(button.props.style).toContainEqual({ opacity: 0.5 });
    });
});
