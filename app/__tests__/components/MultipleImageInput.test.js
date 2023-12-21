import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import MultipleImageInput from '../../components/MultipleImageInput';

describe('MultipleImageInput', () => {
    it('renders correctly with empty imageUris', () => {
        const { getByTestId } = render(<MultipleImageInput />);
        const container = getByTestId('multiple-image-input-container');
        expect(container).toBeTruthy();
    });

    it('renders correctly with imageUris', () => {
        const imageUris = ['image1.jpg', 'image2.jpg'];
        const { getByTestId, getAllByTestId } = render(
            <MultipleImageInput imageUris={imageUris} />
        );
        const container = getByTestId('multiple-image-input-container');
        const images = getAllByTestId('image-input');
        expect(container).toBeTruthy();
        expect(images.length).toBe(imageUris.length);
    });

    it('calls onRemoveImage when remove button is pressed', () => {
        const imageUris = ['image1.jpg', 'image2.jpg'];
        const onRemoveImage = jest.fn();
        const { getAllByTestId } = render(
            <MultipleImageInput imageUris={imageUris} onRemoveImage={onRemoveImage} />
        );
        const removeButtons = getAllByTestId('image-input');
        fireEvent(removeButtons[0],'onChangeImage');
        expect(onRemoveImage).toHaveBeenCalledWith(imageUris[0]);
    });

    it('calls onAddImage when add button is pressed', () => {
        const onAddImage = jest.fn();
        const { getByTestId } = render(
            <MultipleImageInput onAddImage={onAddImage} />
        );
        const addButton = getByTestId('add-button');
        fireEvent(addButton,'onChangeImage');
        expect(onAddImage).toHaveBeenCalled();
    });
});
