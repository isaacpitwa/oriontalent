import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ImageInput from '../../components/ImageInput';

describe('ImageInput', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<ImageInput testID='image-input-container' />);
        const imageInputContainer = getByTestId('image-input-container');

        expect(imageInputContainer).toBeTruthy();
    });
});
