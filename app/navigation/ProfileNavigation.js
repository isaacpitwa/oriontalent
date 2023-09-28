import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator();
import routes from './routes';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/Settings';
import SettingsDetialsScreen from '../screens/SettingsDetails';
import EditDetails from '../screens/EditDetails';
import EditProfileImage from '../screens/EditProfileImage';
import NewPassword from '../screens/NewPassword';
const ProfileNavigation = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name={routes.PROFILESCREEN} component={ProfileScreen} options={{ headerShown: false }}  />
            <Stack.Screen name={routes.SETTINGSSCREEN} component={SettingsScreen} options={{title : "Settings"}}/>
            <Stack.Screen name={routes.EDITDETAILS} component={EditDetails} options={{title : "Edit Details"}}/>
            <Stack.Screen name={routes.EDITPROFILEIMAGE} component={EditProfileImage} options={{title : "Edit Profile Image"}}/>
            <Stack.Screen name={routes.NEWPASSWORD} component={NewPassword} options={{title : "Update Password"}}/>
            <Stack.Screen name={routes.SETTINGDETAILSSCREEN} component={SettingsDetialsScreen} 
                options={({ route }) => ({ title: route.params.pageName })}
            />
        </Stack.Navigator>
    );
}

export default ProfileNavigation;