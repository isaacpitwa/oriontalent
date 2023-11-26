import React from 'react';
import { TextInput, View, StyleSheet, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import defaultStyles from '../config/styles'

function AppTextInput({icon, textInputStyle, width = "100%", ...otherProps}) {
    return (
        <View testID="app-text-input-container" style={[styles.container, {width}]}>
            {icon && <MaterialCommunityIcons  testID="app-text-input-icon" name={icon} size={20} color={defaultStyles.colours.medium} style={styles.icon} />}
            <TextInput 
               testID="app-text-input"
                placeholderTextColor={defaultStyles.colours.medium}
                style={[defaultStyles.text, styles.text, textInputStyle]} {...otherProps}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: defaultStyles.colours.light,
        borderRadius: 50,
        flexDirection: "row", 
        padding: 5,
        marginVertical: 10
    }, 
    icon:{
        margin:10
    },
    text: {
        width: "100%",
    }
})

export default AppTextInput;
