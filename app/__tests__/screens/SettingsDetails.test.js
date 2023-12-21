import React from 'react';
import { render } from '@testing-library/react-native';
import SettingsDetailsScreen from '../../screens/SettingsDetails';

describe('SettingsDetailsScreen', () => {
    it('renders correctly', () => {
        const { getByTestId } = render(<SettingsDetailsScreen route={{params:{detialPage: 'detialPage'}}} />);
        const container = getByTestId('settings-details-container');

        expect(container).toBeDefined();
    });

});
