import { createStackNavigator } from '@react-navigation/stack';
const Stack = createStackNavigator();

import SettingsScreen from '../screens/Settings';
import SettingsDetialsScreen from '../screens/SettingsDetails.js';

const SettingsNavigator = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="Notifications" component={SettingsDetialsScreen} />
        </Stack.Navigator>
    );
}

export default SettingsNavigator;