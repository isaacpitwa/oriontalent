import { Text } from 'react-native';
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import AppForm from '../../../components/forms/AppForm';

describe('AppForm', () => {
    it('renders without crashing', () => {
        render(<AppForm />);
    });

    it('renders children components', () => {
        const { getByText } = render(
            <AppForm>
                <Text>Child Component 1</Text>
                <Text>Child Component 2</Text>
            </AppForm>
        );
        expect(getByText('Child Component 1')).toBeTruthy();
        expect(getByText('Child Component 2')).toBeTruthy();
    });
});
