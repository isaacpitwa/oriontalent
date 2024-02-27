
// TODO - Not important for now, but needs to be implemented to decide which way multimedia handling goes.
import { Dimensions } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import MediaImagesRender from './media/MediaImagesRender';
import { NavigationContainer } from '@react-navigation/native';
import colours from '../../config/colours';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import MediaVideoRender from './media/MediaVideoRender';

const { width } = Dimensions.get('window');
const Tab = createMaterialTopTabNavigator();

/**
 * Renders media content based on the provided feed images and videos.
 * @param {Object} props - The component props.
 * @param {Array} props.feedImages - The array of feed images.
 * @param {Array} props.feedVideos - The array of feed videos.
 * @returns {JSX.Element} - The rendered media content.
 */
function MediaRender({ feedImages, feedVideos, isViewable,title }) {
    return (<>
        {/* Render Tab view if both images and videos are available */}
        {feedVideos.length > 0 && feedImages.length > 0 && (
            <NavigationContainer independent={true}>
                <Tab.Navigator
                    screenOptions={{
                        tabBarActiveTintColor: colours.white,
                        tabBarStyle: {
                            height: 42, backgroundColor: '#A866FF', borderRadius: 4, flexDirection: 'row',
                            justifyContent: 'space-between', alignItems: 'center', width
                        },
                        tabBarIndicatorStyle: {
                            height: 42,
                            backgroundColor: '#743FB8',
                        },
                        tabBarScrollEnabled: true,
                        tabBarItemStyle: {
                            borderRadius: 10,
                            alignItems: 'center',
                            width: width / 2
                        }
                    }}
                >
                    <Tab.Screen
                        name="Images"
                        options={{
                            tabBarLabel: '',
                            tabBarIcon: ({ color }) => (
                                <MaterialCommunityIcons name="image" color={color} size={18} />
                            ),
                        }}
                    >
                        {() => <MediaImagesRender feedImages={feedImages} />}
                    </Tab.Screen>
                    <Tab.Screen name="Videos" options={{
                        tabBarLabel: '',
                        tabBarIcon: ({ color }) => (
                            <MaterialCommunityIcons name="video" color={color} size={18} />
                        ),
                    }}>
                        {() => <MediaVideoRender feedVideos={feedVideos} isViewable={isViewable} title={title} />}
                    </Tab.Screen>
                </Tab.Navigator>
            </NavigationContainer>
        )
        }
        {/* Render videos if only videos are available */}
        {feedVideos.length > 0 && feedImages.length == 0 && <MediaVideoRender feedVideos={feedVideos} isViewable={isViewable} title={title} />}
        {/* Render images if only images are available */}
        {feedVideos.length == 0 && feedImages.length > 0 && <MediaImagesRender feedImages={feedImages} />}
    </>)

}


export default MediaRender