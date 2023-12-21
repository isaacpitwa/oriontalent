import React from "react";
<<<<<<< HEAD
import { Image, StyleSheet , View, Text, KeyboardAvoidingView } from 'react-native'
=======
import { Image, StyleSheet , View, Text, KeyboardAvoidingView, Platform } from 'react-native'
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
import * as yup from 'yup';

import AppForm from "../components/forms/AppForm";
import AppText from "../components/AppText";
import AppFormField from "../components/forms/AppFormField";
import SubmitButton from "../components/forms/SubmitButton";
import routes from "../navigation/routes";

import useAuth from "../auth/useAuth";
import authApi from "../api/auth";

function Signin ({navigation}) {
    const auth = useAuth();
    const handleSubmit = async (values) => {
        const result = await authApi.signin(values);
        if(!result.ok) return alert("Could not log in the user");
        auth.logIn(result.data);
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
                validationSchema={validationSchema}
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
                    <SubmitButton title="Sign in" />
                </View>
                <View style={styles.passRec}>
                    <Text style={styles.passRecText} onPress={() => navigation.navigate(routes.REQUESTRECOVERYDIGITS)}>Forgot password?</Text>
                </View>
            </AppForm>
            </View>
            
        </KeyboardAvoidingView>
    )
}
const validationSchema = yup.object().shape({
    email: yup
        .string()
        .email('Please enter a valid email address')
        .required('Email is required'),
    password: yup
        .string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required'),
});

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