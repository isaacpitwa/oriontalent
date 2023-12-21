import React from 'react';
import { Image, ImageBackground, StyleSheet , View, Text } from 'react-native';
import AppButton from '../components/AppButton';
import PaperButton from '../components/PaperComponents/Button';
import colours from '../config/colours';

import routes from '../navigation/routes';
import { StatusBar } from 'expo-status-bar';

function WelcomeSreen({ navigation }){
    return(
        <ImageBackground
            blurRadius={15}
            style={styles.background}
            source={require('../assets/gray_background.jpg')}
        >
        <View style={styles.logoContainer}>
            <Image testID="logo" style={styles.logo} source={require('../assets/orion_emptybg.png')}/>
            <Text testID= "tagline" style={styles.tagline}>Let's build the world's first talent ecosystem together.</Text>

        </View>
        <View style={styles.buttonsContainer}>
            <PaperButton testID='signup-button' title="SignUp" style={styles.button} onPress={() => navigation.navigate(routes.SIGNUP)}/>
            <PaperButton testID="signin-button" title="Signin" colour='tertiaryColour' style={styles.button} onPress={() => navigation.navigate(routes.SIGNIN)} />
        </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({  
    button:{
        margin: 5
    },
    background:{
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
    buttonsContainer:{
        padding: 20,
        width: "100%"
    },
    tagline:{
        fontSize: 25,
        fontWeight: "600",
        paddingVertical: 20,
        textAlign:'center',
        padding: "5%",
        color: colours.white
    }


})

export default WelcomeSreen;