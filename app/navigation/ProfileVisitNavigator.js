import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator();
import routes from './routes';

import FeedScreen from '../screens/FeedScreen';
import ProfileVisit from '../screens/ProfileVisit';

const ProfileNavigation = () => {
    return(
        <Stack.Navigator>
            <Stack.Screen name={routes.FEEDSCREEN} component={FeedScreen} options={{ headerShown: false }}  />
            <Stack.Screen name={routes.PROFILEVISIT} component={ProfileVisit} options={({ route }) => ({ title: route.params.data.fullname })}
            />
        </Stack.Navigator>
    );
}

export default ProfileNavigation;