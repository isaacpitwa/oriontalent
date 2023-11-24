import React, { useState } from "react";
import { Image, ImageBackground, StyleSheet , View, Text, KeyboardAvoidingView, Platform } from 'react-native'

import Screen from "../components/Screen";
import colours from "../config/colours";
import AppForm from "../components/forms/AppForm";
import AppText from "../components/AppText";
import AppFormField from "../components/forms/AppFormField";
import SubmitButton from "../components/forms/SubmitButton";
import routes from "../navigation/routes";

import useAuth from "../auth/useAuth";
import authApi from "../api/auth";

function Signin ({navigation}) {

    const [disabled, setDisabled] = useState(false);

    const auth = useAuth();

    const handleSubmit = async (values) => {
        setDisabled(true);
        const result = await authApi.signin(values);
        
        if(!result.ok) {
            setDisabled(false);
            return alert("Could not log in the user");
        }
        
        auth.logIn(result.data);
        setDisabled(false);
    }

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}>

            <View
                testID="form"
                style={styles.form}
            >
            <View style={styles.logoContainer}>
                <Image  testID="logo" style={styles.logo} source={require('../assets/orion_emptybg.png')}/>
            </View>
            <AppForm 
                initialValues={{
                    email: "",
                    password: ""
                }}
                onSubmit={handleSubmit}
            >
                <View style={styles.banner}>
                    <AppText>Sign in to Orion.</AppText>
                </View>
                <AppFormField 
                    autoCapitalize="none"
                    autoCorrect={false}
                    icon="at"
                    keyboardType="email-address"
                    placeholder="Email address"
                    name="email"
                    width="90%"
                    textContentType="name"
                />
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
                    <SubmitButton disabled={disabled} title="Sign in"/>
                </View>
                <View style={styles.passRec}>
                    <Text style={styles.passRecText} onPress={() => navigation.navigate(routes.REQUESTRECOVERYDIGITS)}>Forgot password?</Text>
                </View>
            </AppForm>
            </View>
            
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container : {
        flex: 1,
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        paddingBottom: 80,
        width: "100%"
    },
    banner: {
        paddingBottom: 20,
    },
    form: {
        paddingBottom: 50,
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
    },
    logo: {
        width: 220,
        height: 220,
    },
    logoContainer: {
        alignItems: "center"
    },
    submit: {
        flexDirection: "column",
        width: "100%",
        padding: 20,
    }
})

export default Signin;