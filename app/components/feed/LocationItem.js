import React from "react";
import { StyleSheet, Text, TouchableOpacity  } from 'react-native';

function LocationItem({item, onPress, backgroundColor, textColor}) {
    return (
        <>
            <TouchableOpacity onPress={onPress} style={[styles.container, {backgroundColor}]}>
                <Text style={[styles.title, {color: textColor}]}>{item.name}</Text>
            </TouchableOpacity>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 3,
        borderRadius: 5,
        marginVertical: 2,
    }
})

export default LocationItem;