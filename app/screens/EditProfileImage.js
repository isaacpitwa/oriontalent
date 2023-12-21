import React, { useState } from 'react';
<<<<<<< HEAD
import { StyleSheet, View, KeyboardAvoidingView } from 'react-native';
=======
import { StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09

import FormSingleImagePicker from "../components/forms/FormSingleImagePicker";
import AppForm from '../components/forms/AppForm';
import AppText from '../components/AppText';
import AppFormField from '../components/forms/AppFormField';
import SubmitButton from '../components/forms/SubmitButton';
import ProfileImageEdit from '../components/ProfileImageEdit';
import useAuth from '../auth/useAuth';

function EditProfileImage({ navigation }) {

    const { user } = useAuth();

    const handleSubmit = async (values) => {
        console.log(values);
    }

    return (
<<<<<<< HEAD
        <View style={styles.container}>
=======
        <View  testID="edit-profile-image-container" style={styles.container}>
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
            <KeyboardAvoidingView 
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <AppForm
                initialValues={{
                    image: ""
                }}
                onSubmit={handleSubmit}
            >
            <ProfileImageEdit name='image' imageUri={user.profileImage}  style={styles.profileImage}/>
            <View style={styles.submit}>
                <SubmitButton title="Change profile image" />
            </View>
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
        marginBottom: 30
    },
    submit :{
        flex: 1,
        flexDirection: "column",
        width: "100%",
        padding: 20,
    },
});

export default EditProfileImage;