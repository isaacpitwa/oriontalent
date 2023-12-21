import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator();
import routes from './routes';

import FeedScreen from '../screens/FeedScreen';
<<<<<<< HEAD
import ProfileVisit from '../screens/ProfileVisit';
=======
import ProfileVisit from '../screens/profileVisit/ProfileVisit';
import PostDetails from '../screens/profileVisit/PostDetails';
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09

const ProfileNavigation = () => {
    return(
        <Stack.Navigator>
            <Stack.Screen name={routes.FEEDSCREEN} component={FeedScreen} options={{ headerShown: false }}  />
<<<<<<< HEAD
            <Stack.Screen name={routes.PROFILEVISIT} component={ProfileVisit} options={({ route }) => ({ title: route.params.data.fullname })}
            />
        </Stack.Navigator>
    );
=======
            <Stack.Screen name={routes.PROFILEVISIT} component={ProfileVisit} options={({ route }) => ({ title: route.params.data.fullname })}/>
            <Stack.Screen name={routes.POSTDETAILS_PROFILEVISIT} component={PostDetails}  options={({ route }) => ({ title: `` ,headerTitleAlign: 'left'})}/>
        </Stack.Navigator>
    );

>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
}

export default ProfileNavigation;