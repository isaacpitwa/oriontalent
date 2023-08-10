import { StyleSheet, View, Text, Button, FlatList } from 'react-native'
import useAuth from "../auth/useAuth";
import routes from '../navigation/routes';
import PressableListItem from '../components/PressableListItem';
import ListItemSeparator from '../components/ListItemSeparator';
import Icon from '../components/Icon';

const menuItems = [
    {
        title: "Edit Details",
        icon: {
            name: "account-settings",
            backgroundColor: "#f5c518"
        }
    },
    {
        title: "Change Profile Picture",
        icon: {
            name: "account-settings",
            backgroundColor: "#f5c518"
        }
    },
    {
        title: "Change Password",
        icon: {
            name: "account-settings",
            backgroundColor: "#f5c518"
        }
    }
];


const SettingsScreen = ({setActivePage, navigation}) => {
    const { logOut } = useAuth();


    const handleSettingsNavigation = (nextPageName) => {

    }

    return (
        <View style={styles.container}>
            <FlatList
                data={menuItems}
                keyExtractor={menuItem => menuItem.title}
                ItemSeparatorComponent={ListItemSeparator}
                scrollEnabled={false}
                renderItem={({ item }) => <PressableListItem 
                        title={item.title}
                        IconComponent={
                            <Icon name={item.icon.name}  backgroundColor={item.icon.backgroundColor} />
                        }
                        onPress={() => navigation.navigate(routes.SETTINGDETAILSSCREEN, { pageName: item.title })}
                    /> 
                }
                
            />

            <Button title="Log Out" onPress={logOut} />
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
       
    }
});

export default SettingsScreen;