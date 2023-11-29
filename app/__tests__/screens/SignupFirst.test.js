// Import the necessary dependencies
import React from 'react';
import { render } from '@testing-library/react-native';

// Import the component you want to test
import SignupFirstScreen from '../../screens/SignupFirst';

// Write the test case
test('renders correctly', () => {
    // Render the component
    const { getByTestId } = render(<SignupFirstScreen />);
    
    // Assert that the component renders without any errors
    expect(getByTestId('SignupFirst')).toBeTruthy();
});
