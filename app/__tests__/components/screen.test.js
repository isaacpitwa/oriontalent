import React from 'react';
import { render } from '@testing-library/react-native';
import { Text } from 'react-native';
import Screen from '../../components/Screen';

describe('Screen', () => {
  it('renders children correctly', () => {
    const { getByTestId } = render(
      <Screen testID="screen">
        <Text >Hello World</Text>
      </Screen>
    );

    const screen = getByTestId('screen');
    expect(screen).toBeDefined();
  });

  it('applies custom styles correctly', () => {
    const { getByTestId } = render(
      <Screen testID="screen" style={{ backgroundColor: 'red' }}>
        <Text>Hello World</Text>
      </Screen>
    );

    const screen = getByTestId('screen');

    expect(screen.props.style[1][1]).toEqual({ backgroundColor: 'red' });
  });
});