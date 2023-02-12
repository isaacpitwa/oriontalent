import React from "react";
import { StyleSheet, View, KeyboardAvoidingView } from "react-native";
import FormSingleImagePicker from "../components/forms/FormSingleImagePicker";
import colours from "../config/colours";

import Screen from "../components/Screen";
import AppForm from "../components/forms/AppForm";
import AppText from "../components/AppText";
import AppFormField from "../components/forms/AppFormField";
import SubmitButton from "../components/forms/SubmitButton";
import InterestsPage from "./testScreen";

function SignupFirst(){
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
                <AppFormField 
                    autoCapitalize="words"
                    autoCorrect={false}
                    icon="at"
                    keyboardType="default"
                    placeholder="Orion account name"
                    name="name"
                    width="90%"
                    textContentType="name"/>
                <AppFormField 
                    autoCapitalize="words"
                    autoCorrect={false}
                    icon="account"
                    keyboardType="default"
                    placeholder="Full name"
                    name="fullname"
                    width="90%"
                    textContentType="name"/>
                <AppFormField 
                    autoCapitalize="words"
                    autoCorrect={false}
                    icon="map-marker"
                    keyboardType="default"
                    placeholder="Your location"
                    name="location"
                    width="90%"
                    textContentType="name"/>
                    {/* <InterestsPage /> */}
                <View style={styles.submit}>
                    <SubmitButton title="Next"/>
                </View>
            </AppForm>
        </Screen>
    )
}

const styles = StyleSheet.create({
    banner:{
        paddingBottom: 20
    },
    container :{
        backgroundColor : colours.background,
        padding:10,
        flex: 1,
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center"
    },
    submit :{
        width: "100%",
        padding: 20,
    }
})

export default SignupFirst;