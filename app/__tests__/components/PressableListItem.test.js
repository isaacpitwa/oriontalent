import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import PressableListItem from '../../components/PressableListItem';
import Icon from '../../components/Icon';

describe('PressableListItem', () => {
    const mockOnPress = jest.fn();
    const mockTitle = 'Test Title';
    const mockSubTitle = 'Test Subtitle';
    const mockImage = require('../../assets/icon.png');
    const mockIconComponent = <Icon name="test-icon" />;
    
    it('renders correctly', () => {
        const { getByTestId, getByText } = render(
            <PressableListItem
                title={mockTitle}
                subTitle={mockSubTitle}
                image={mockImage}
                iconComponent={mockIconComponent}
                onPress={mockOnPress}
            />
        );
        
        const listItemContainer = getByTestId('list-item-container');
        const titleText = getByText(mockTitle);
        const subTitleText = getByText(mockSubTitle);
        const iconComponent = getByTestId('icon');
        
        expect(listItemContainer).toBeTruthy();
        expect(titleText).toBeTruthy();
        expect(subTitleText).toBeTruthy();
        expect(iconComponent).toBeTruthy();
    });
    
    it('calls onPress when pressed', () => {
        const { getByTestId } = render(
            <PressableListItem
                title={mockTitle}
                subTitle={mockSubTitle}
                image={mockImage}
                iconComponent={mockIconComponent}
                onPress={mockOnPress}
            />
        );
        
        const listItemContainer = getByTestId('list-item-container');
        fireEvent.press(listItemContainer);
        
        expect(mockOnPress).toHaveBeenCalled();
    });
});
