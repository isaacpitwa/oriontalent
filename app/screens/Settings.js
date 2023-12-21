import { StyleSheet, View, Text, Button, FlatList } from 'react-native'
import useAuth from "../auth/useAuth";
import routes from '../navigation/routes';
import PressableListItem from '../components/PressableListItem';
import ListItemSeparator from '../components/ListItemSeparator';
import Icon from '../components/Icon';
import menuItems from '../navigation/SettingsMenu';

const SettingsScreen = ({navigation}) => {
    const { logOut } = useAuth();

    return (
<<<<<<< HEAD
        <View style={styles.container}>
=======
        <View testID="settings-screen-container" style={styles.container}>
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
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
                        onPress={() => navigation.navigate(item.route , { pageName: item.title })}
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