import React, { useState } from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';
import * as yup from 'yup';

import AppForm from '../components/forms/AppForm';
import AppFormField from '../components/forms/AppFormField';
import SubmitButton from '../components/forms/SubmitButton';

import useAuth from '../auth/useAuth';

function EditDetails({ navigation }) {
    const { user } = useAuth();

    const handleSubmit = async (values) => {
        // console.log(values);
    }

    return (
        <View style={styles.container}>
            <KeyboardAvoidingView 
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <AppForm
                initialValues={{
                    email: user.user,
                    location: user.location
                }}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
            >
                <AppFormField
                    autoCapitalize="none"
                    autoCorrect={false}
                    icon="at"
                    keyboardType="email-address"
                    placeholder="Email address"
                    name="email"
                    width="90%"
                    textContentType="emailAddress"
                />
                <AppFormField 
                    autoCapitalize="words"
                    autoCorrect={false}
                    icon="map-marker"
                    keyboardType="default"
                    placeholder="Your location"
                    name="location"
                    width="90%"
                    textContentType="name"
                />
            <SubmitButton title="Update" />
            </AppForm>
            </KeyboardAvoidingView>
        </View>
    )
}

const validationSchema = yup.object().shape({
    location: yup.string().required('Location is required'),
    email: yup.string().email('Please enter a valid email address').required('Email is required'),
});
const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    heading:{
        paddingTop: 20,
    }
});

export default EditDetails;