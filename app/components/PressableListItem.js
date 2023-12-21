import React from 'react';
import { View, StyleSheet, Image, TouchableHighlight } from 'react-native';
import colours from '../config/colours';
import AppText from './AppText';
function PressableListItem({ title, subTitle, image, iconComponent, onPress }) {
    return (
        <TouchableHighlight
            underlayColor={colours.light}
            onPress={onPress}
<<<<<<< HEAD
            >
            <View style={styles.container}>
                {iconComponent}
                {image && <Image style={styles.image} source={image} />}
=======
            testID="list-item-container"
            >
            <View style={styles.container}>
                {iconComponent}
                {image && <Image style={styles.image} source={image}  />}
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
                <View style={styles.detailsContainer}>
                    <AppText style={styles.title} numberOfLines={1}>{title}</AppText>
                    {subTitle && <AppText style={styles.subTitle} numberOfLines={2}>{subTitle}</AppText>}
                </View>

            </View>
        </TouchableHighlight>
    );
}

const styles = StyleSheet.create({
    container:{
        alignItems: "center",
        flexDirection: "row",
        padding: 15, 
        backgroundColor: colours.white
    },
    image:{
        width: 70,
        height: 70,
        borderRadius: 35,
    },
    subTitle:{
        color: colours.light
    },
    title:{
        fontWeight:"500",
    }


});

export default PressableListItem;
