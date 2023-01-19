import React from "react";
import { Image, ImageBackground, StyleSheet , View, Text } from 'react-native'

import Screen from "../components/Screen";
import colours from "../config/colours";

function Signin () {
    return (
        <Screen style={styles.container}>

            <View style={styles.logoContainer}>
                <Image style={styles.logo} source={require('../assets/orion_emptybg.png')}/>
            </View>
            
        </Screen>
    )
}

const styles = StyleSheet.create({
    container :{
        backgroundColor : colours.backgroundShade,
        flex: 1,
        flexDirection: "column",
        justifyContent: "flex-end",
        alignItems: "center"
    },
    logo:{
        width: 220,
        height: 220,
    },
    logoContainer:{
        position: "absolute",
        top: 70,
        alignItems: "center"
    },
})

export default Signin;