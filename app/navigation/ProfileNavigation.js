import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator();
import routes from './routes';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/Settings';
import SettingsDetialsScreen from '../screens/SettingsDetails';

const ProfileNavigation = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name={routes.PROFILESCREEN} component={ProfileScreen} options={{ headerShown: false }}  />
            <Stack.Screen name={routes.SETTINGSSCREEN} component={SettingsScreen} options={{title : "Settings"}}/>
            <Stack.Screen name={routes.SETTINGDETAILSSCREEN} component={SettingsDetialsScreen} 
                options={({ route }) => ({ title: route.params.pageName })}
            />
        </Stack.Navigator>
    );
}

export default ProfileNavigation;