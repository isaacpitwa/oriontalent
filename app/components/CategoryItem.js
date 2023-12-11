import { View, StyleSheet, Text, Image} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import defaultStyles from '../config/styles'

const CategoryItem = ({ item }) => {
    return (
        <View testID="category-item-container" style={styles.container}>
            <MaterialCommunityIcons name={'pound'} size={15} color={defaultStyles.colours.medium} style={styles.icon} />
            <Text testID="category-item-title" style={styles.title}>{item}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 5,
        width: "100%",
    }, 
    title: {
        fontSize: 10,
        color: defaultStyles.colours.medium,
    }
});

export default CategoryItem;