// jest.setup.js
import 'react-native-gesture-handler/jestSetup'; // Add this line if you're using React Navigation

jest.mock('@react-native-async-storage/async-storage', () => require('mock-async-storage').default);
