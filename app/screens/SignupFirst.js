import React from "react";
import { StyleSheet, View, KeyboardAvoidingView, FlatList, ScrollView, Text } from "react-native";
import FormSingleImagePicker from "../components/forms/FormSingleImagePicker";
import colours from "../config/colours";
import Button from "../components/PaperComponents/Button";

import Screen from "../components/Screen";
import AppForm from "../components/forms/AppForm";
import AppText from "../components/AppText";
import AppFormField from "../components/forms/AppFormField";
import SubmitButton from "../components/forms/SubmitButton";

import routes from "../navigation/routes";
import useAuth from "../auth/useAuth";
import authApi from "../api/auth";

import interests from "../util/types.json"

function SignupFirst({navigation}){

    const auth = useAuth();
    
    const handleSubmit = async (values) => {
        console.log(values);
        const {email, fullname, location, password, image} = values;
        // const result = await authApi.signup(email, password, location, fullname);
        const result1 = await authApi.sign(values);
        const getUser = await authApi.getuser();
        if(!result1.ok) alert("Could not register the user");
        console.log("result1" + result1);
        if(result1.ok){
            navigation.navigate(routes.SIGNUPSECOND);
        }
    }

    return(
            <Screen style={styles.container}>
                <AppForm
                    initialValues={{
                        image: ""
                    }}
                    onSubmit={handleSubmit}
                >
                    <View style={styles.banner}>
                        <AppText>Sign up with Orion</AppText>
                    </View>
                    <FormSingleImagePicker name="image" />
                    <AppFormField 
                        autoCapitalize="words"
                        autoCorrect={false}
                        icon="at"
                        keyboardType="email-address"
                        placeholder="Email address"
                        name="email"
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
                    <AppFormField
                        autoCapitalize="none"
                        autoCorrect={false}
                        icon="lock"
                        placeholder="Password"
                        textContentType="password"
                        secureTextEntry
                        width="90%"
                        name="password"
                    />
                    <View style={styles.submit}>
                        <SubmitButton title="Next"/>
                    </View>
                </AppForm>
                
            </Screen>
    )
}

const styles = StyleSheet.create({
    button:{
    },
    banner:{
        paddingBottom: 20
    },
    container :{
        width: "100%",
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    submit :{
        flex: 1,
        flexDirection: "column",
        width: "100%",
        padding: 20,
    }
})

export default SignupFirst;