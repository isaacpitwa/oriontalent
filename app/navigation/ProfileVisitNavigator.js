import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator();
import routes from './routes';

import FeedScreen from '../screens/FeedScreen';
import ProfileVisit from '../screens/profileVisit/ProfileVisit';
import PostDetails from '../screens/profileVisit/PostDetails';
import LeaderBoard from '../screens/LeaderBoard';
import ShareIconButton from '../components/ShareIconButton';
import colours from '../config/colours';

const ProfileNavigation = () => {
    return(
        <Stack.Navigator>
            <Stack.Screen name={routes.FEEDSCREEN} component={FeedScreen} options={{ headerShown: false }}  />
            {/* <Stack.Screen name={routes.LEADERBOARD} component={LeaderBoard} options={{ headerShown: false }}  /> */}
            <Stack.Screen name={routes.PROFILEVISIT} 
            component={ProfileVisit} 
            options={({ route }) => ({
                 title: route.params.data.fullname,
                 headerRight: ()=> <ShareIconButton color={colours.primaryColour} />,
                 })}

            />
            <Stack.Screen name={routes.POSTDETAILS_PROFILEVISIT} component={PostDetails}  options={({ route }) => ({ title: `` ,headerTitleAlign: 'left'})}/>
        </Stack.Navigator>
    );

}

export default ProfileNavigation;