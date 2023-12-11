import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import AppTextInput from '../../components/AppTextInput';

describe('AppTextInput', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<AppTextInput />);
        const textInput = getByTestId('app-text-input');
        expect(textInput).toBeTruthy();
    });

    it('calls the onChangeText callback when text is entered', () => {
        const onChangeText = jest.fn();
        const { getByTestId } = render(<AppTextInput onChangeText={onChangeText} />);
        const textInput = getByTestId('app-text-input');
        fireEvent.changeText(textInput, 'Hello');
        expect(onChangeText).toHaveBeenCalledWith('Hello');
    });

    it('applies the provided styles', () => {
        const customStyles = { backgroundColor: 'red', borderRadius: 10 };
        const { getByTestId } = render(<AppTextInput textInputStyle={customStyles} />);
        const container = getByTestId('app-text-input');
        expect(container.props.style).toEqual(expect.arrayContaining([customStyles]));
    });
});
