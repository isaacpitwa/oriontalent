import React from "react";
import { Image, StyleSheet, View, Text, KeyboardAvoidingView, Platform, Pressable } from 'react-native'
import * as yup from 'yup';

import AppForm from "../components/forms/AppForm";
import AppText from "../components/AppText";
import AppFormField from "../components/forms/AppFormField";
import SubmitButton from "../components/forms/SubmitButton";
import routes from "../navigation/routes";
import GoogleIcon from '../assets/svg/GoogleIcon';
import AppleIcon from '../assets/svg/AppleIcon';
import FacebookIcon from '../assets/svg/facebookIcon';


import useAuth from "../auth/useAuth";
import authApi from "../api/auth";
import { IconButton } from "react-native-paper";

function Signin({ navigation }) {
    const auth = useAuth();
    const handleSubmit = async (values) => {
        const result = await authApi.signin(values);
        if (!result.ok) {
            const message = result.data.details ? result.data.details[0].message : result.data.error ? result.data.error : 'Login unsuccessful. Please try again.'
            return alert(message)
        };
        auth.logIn(result.data);
    }

    const onSignUpPressed = () => {
        navigation.navigate(routes.SIGNUP)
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
                    <Image testID="logo" style={styles.logo} source={require('../assets/orion_emptybg.png')} />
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
            <View style={{
                flexDirection: 'row',
                justifycontent: 'center',
                alignItems: 'center',
                marginVertical: 16
            }}>
                <IconButton
                    icon={() => <GoogleIcon />}
                    size={21}
                    onPress={() => console.log('Google Sign In')}
                />
                <IconButton
                    icon={() => <AppleIcon />}
                    size={21}
                    onPress={() => console.log('Apple Sign In')}
                />
                <IconButton
                    icon={() => <FacebookIcon />}
                    size={21}
                    onPress={() => console.log('Facebook Sign In')}
                />
            </View>
            <View style={styles.bottomSection}>
                <AppText style={styles.bottomText}>Don't have account?</AppText>
                <Pressable onPress={onSignUpPressed}>
                    <AppText style={styles.bottomAction}>Sign up</AppText>
                </Pressable>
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
    container: {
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
    },
    bottomSection: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        position: "absolute",
        bottom: 24
    },
    bottomText:
    {
        paddingRight: 5,
        fontSize: 16,
        color: 'gray'
    },
    bottomAction: {
        paddingRight: 5,
        fontSize: 16,
        fontWeight: "600",
    }

})

export default Signin;