import React, { useState } from 'react';
import { StyleSheet, View, KeyboardAvoidingView } from 'react-native';

import FormSingleImagePicker from "../components/forms/FormSingleImagePicker";
import AppForm from '../components/forms/AppForm';
import AppText from '../components/AppText';
import AppFormField from '../components/forms/AppFormField';
import SubmitButton from '../components/forms/SubmitButton';

function EditProfileImage({ navigation }) {

    const handleSubmit = async (values) => {
        console.log(values);
    }

    return (
        <View style={styles.container}>
            <KeyboardAvoidingView 
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <AppForm
                initialValues={{
                    image: ""
                }}
                onSubmit={handleSubmit}
            >
            <FormSingleImagePicker name="image" style={styles.profileImage}/>

            <SubmitButton title="Change profile image" />
            </AppForm>

            </KeyboardAvoidingView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        width: "100%",
        flex: 1,
        alignItems: 'center'
    },
    heading:{
        paddingTop: 20,
    },
    profileImage :{
        borderRadius: 100,
        height: 200,
        width: 200,
    }
});

export default EditProfileImage;