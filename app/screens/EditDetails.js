import React, { useState } from 'react';
import { StyleSheet, View, KeyboardAvoidingView } from 'react-native';

import Screen from '../components/Screen';
import AppForm from '../components/forms/AppForm';
import AppText from '../components/AppText';
import AppFormField from '../components/forms/AppFormField';
import SubmitButton from '../components/forms/SubmitButton';

function EditDetails({ navigation }) {
    const handleSubmit = async (values) => {
        console.log(values);
    }

    return (
        <View style={styles.container}>
            <KeyboardAvoidingView 
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <AppForm
                initialValues={{
                    name: ""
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
                    textContentType="name"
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