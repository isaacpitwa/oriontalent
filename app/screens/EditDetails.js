import React, { useState } from 'react';
import { StyleSheet, View, KeyboardAvoidingView } from 'react-native';

import Screen from '../components/Screen';
import AppForm from '../components/forms/AppForm';
import AppText from '../components/AppText';
import AppFormField from '../components/forms/AppFormField';
import SubmitButton from '../components/forms/SubmitButton';

import useAuth from '../auth/useAuth';

function EditDetails({ navigation }) {

    const { user } = useAuth();

    console.log(user);
    const handleSubmit = async (values) => {
        console.log(values);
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

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    heading:{
        paddingTop: 20,
    }
});

export default EditDetails;