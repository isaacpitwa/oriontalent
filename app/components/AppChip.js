import React from 'react';

import { View, StyleSheet, Text } from 'react-native'
import colours from '../config/colours';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import defaultStyles from '../config/styles'

const AppChip = ({title, onPressClose, color, icon, size, closable}) => {
    return(
        <>
            <View testID="chip-container" style={styles.container}>
                {icon && <MaterialCommunityIcons name={icon} size={20} color={defaultStyles.colours.medium} style={styles.icon} />}
                <Text>{title}</Text>
                {closable && <MaterialCommunityIcons testID="close-button" name="close" size={20} color={defaultStyles.colours.medium} style={styles.icon} onPress={onPressClose}/>}
            </View>
        </>
    )
};

const styles = StyleSheet.create({
    container:{
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 0.5,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 5,
    }
});

export default AppChip;