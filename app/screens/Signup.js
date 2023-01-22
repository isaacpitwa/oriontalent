import React from "react";
import { StyleSheet, View } from "react-native";
import FormSingleImagePicker from "../components/forms/FormSingleImagePicker";
import colours from "../config/colours";

import Screen from "../components/Screen";
import AppForm from "../components/forms/AppForm";
import AppText from "../components/AppText";

function Signup(){
    return(
        <Screen style={styles.container}>
            <AppForm
                initialValues={{
                    image: ""
                }}
                onSubmit={() => console.log("Submit")}
            >
                <View style={styles.banner}>
                    <AppText>Sign up with Orion</AppText>
                </View>
                <FormSingleImagePicker name="image" />
            </AppForm>
        </Screen>
    )
}

const styles = StyleSheet.create({
    banne:{
        paddingBottom: 20
    },
    container :{
        backgroundColor : colours.backgroundShade,
        padding:10,
        flex: 1,
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center"
    }
})

export default Signup;