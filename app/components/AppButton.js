 import React from "react";
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import colours from "../config/colours";

function AppButton ({title, onPress, colour="primaryColour", selected = false, disabled=false}) {
    return(
        <TouchableOpacity disabled={disabled} style={[styles.button, {backgroundColor: colours[colour]}]} onPress={onPress}>
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button:{
        backgroundColor: colours.primaryColour,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
        padding: 15,
        width: "100%",
        marginVertical: 10,
    },
    text:{
        color: colours.white,
        fontSize: 18,
        textTransform: "uppercase",
        fontWeight: "bold"
    }
})


export default AppButton;