import React from "react";
import { StyleSheet } from "react-native";
import ImageInput from "../components/ImageInput";
import colours from "../config/colours";

import Screen from "../components/Screen";
function Signup(){
    return(
        <Screen style={styles.container}>
            <ImageInput />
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
    }
})

export default Signup;