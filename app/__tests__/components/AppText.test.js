import React from 'react';
import { render } from '@testing-library/react-native';
import AppText from '../../components/AppText';

describe('AppText', () => {
    it('renders children correctly', () => {
        const { getByText } = render(<AppText>Hello World</AppText>);
        const textElement = getByText('Hello World');
        expect(textElement).toBeTruthy();
    });

    it('applies custom styles correctly', () => {
        const { getByTestId } = render(
            <AppText style={{ color: 'red' }} testID="custom-style-text">
                Custom Style Text
            </AppText>
        );
        const textElement = getByTestId('custom-style-text');
        expect(textElement.props.style[1]).toEqual({'color': 'red'});
    });
});
