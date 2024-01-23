
// TODO - Not important for now, but needs to be implemented to decide which way multimedia handling goes.
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import MediaImagesRender from './media/MediaImagesRender';
import { NavigationContainer } from '@react-navigation/native';
import colours from '../../config/colours';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import MediaVideoRender from './media/MediaVideoRender';

const { width } = Dimensions.get('window');
const Tab = createMaterialTopTabNavigator();

function MediaRender({ feedImages, feedVideos }) {
    return (<>

        { feedVideos.length > 0 && feedImages.length > 0 && (
            <NavigationContainer independent={true}>
                <Tab.Navigator
                    screenOptions={{
                        tabBarActiveTintColor: colours.white,
                        tabBarStyle: {
                            height: 42, backgroundColor: '#D896FF', borderRadius: 4, flexDirection: 'row',
                            justifyContent: 'space-between', alignItems: 'center', width
                        },
                        tabBarIndicatorStyle: {
                            height: 42,
                            backgroundColor: '#BE29EC',
                        },
                        tabBarScrollEnabled: true,
                        tabBarItemStyle: {
                            borderRadius: 10,
                            alignItems: 'center'
                        }
                    }}
                >
                    <Tab.Screen name="Images" component={() => <MediaImagesRender feedImages={feedImages} />}
                        options={{
                            tabBarLabel: '',
                            tabBarIcon: ({ color, size }) => (
                                <MaterialCommunityIcons name="image" color={color} size={18} />
                            ),
                        }}
                    />
                    <Tab.Screen name="Videos"
                        component={() => <MediaVideoRender feedVideos={feedVideos} />}
                        options={{
                            tabBarLabel: '',
                            tabBarIcon: ({ color, size }) => (
                                <MaterialCommunityIcons name="video" color={color} size={18} />
                            ),

                        }}
                    />
                </Tab.Navigator>
            </NavigationContainer>
        )
        }

        {feedVideos.length > 0 && feedImages.length == 0 && <MediaVideoRender feedVideos={feedVideos} />}
        {feedVideos.length == 0 && feedImages.length > 0 && <MediaImagesRender feedImages={feedImages} />}
    </>)

}

const styles = StyleSheet.create({

})

export default MediaRender