import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator();
import routes from './routes';

import FeedScreen from '../screens/FeedScreen';
import ProfileVisit from '../screens/profileVisit/ProfileVisit';
import PostDetails from '../screens/profileVisit/PostDetails';
import ShareIconButton from '../components/ShareIconButton';
import FollowButon from '../components/user/FollowButon';

const ProfileNavigation = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name={routes.FEEDSCREEN} component={FeedScreen} options={{ headerShown: false }} />
            <Stack.Screen name={routes.PROFILEVISIT}
                component={ProfileVisit}
                options={({ route }) => ({
                    title: route.params.data.fullname,
                    headerRight: () => <ShareIconButton />,
                })}
            />
            <Stack.Screen name={routes.POSTDETAILS_PROFILEVISIT}
                component={PostDetails}
                options={
                    ({ route }) => (
                        {
                            headerTitleAlign: 'left',
                            title: '',
                            headerRight: () => <FollowButon profile={route.params.data.author} isRound={false} />
                        })} />
        </Stack.Navigator>
    );

}

export default ProfileNavigation;