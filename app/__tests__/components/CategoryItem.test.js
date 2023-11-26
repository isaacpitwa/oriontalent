import React from 'react';
import { render } from '@testing-library/react-native';
import CategoryItem from '../../components/CategoryItem';
import defaultStyles from '../../config/styles'


describe('CategoryItem', () => {
    const item = 'Category 1';
    it('renders the category title', () => {
        const { getByText } = render(<CategoryItem item={item} />);
        const titleElement = getByText(item);
        expect(titleElement).toBeTruthy();
    });
    it('applies the correct styles', () => {
        const { getByTestId } = render(<CategoryItem item={item} />);
        const containerElement = getByTestId('category-item-container');
        expect(containerElement.props.style).toEqual({
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 10,
            paddingVertical: 5,
            width: '100%',
        });

        const titleElement = getByTestId('category-item-title');
        expect(titleElement.props.style).toEqual({
            fontSize: 10,
            color: defaultStyles.colours.medium,
        });
    });
});
