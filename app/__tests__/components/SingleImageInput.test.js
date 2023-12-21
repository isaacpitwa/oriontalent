import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SingleImageInput from '../../components/SingleImageInput';

describe('SingleImageInput', () => {
    it('renders correctly with image', () => {
        const imageUri = 'https://example.com/image.jpg';
        const onRemoveImage = jest.fn();
        const onAddImage = jest.fn();
        const { getByTestId, getByText } = render(
            <SingleImageInput
                imageUri={imageUri}
                onRemoveImage={onRemoveImage}
                onAddImage={onAddImage}
                testID='image'
            />
        );

        const image = getByTestId('image');
        expect(image).toBeTruthy();

    });

    it('renders correctly without image', () => {
        const onRemoveImage = jest.fn();
        const onAddImage = jest.fn();
        const { getByTestId} = render(
            <SingleImageInput
                onRemoveImage={onRemoveImage}
                onAddImage={onAddImage}
                testID='image'
            />
        );

        const image = getByTestId('image');
        expect(image).toBeTruthy();
    });
});
