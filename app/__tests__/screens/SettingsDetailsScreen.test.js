import React from 'react';
import { render } from '@testing-library/react-native';
import SettingsDetailsScreen from '../../screens/SettingsDetailsScreen';

describe('SettingsDetailsScreen', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<SettingsDetailsScreen />);
        const container = getByTestId('settings-details-screen-container');

        expect(container).toBeDefined();
    });
});
