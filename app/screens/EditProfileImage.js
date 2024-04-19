import React, { useState } from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';

import AppForm from '../components/forms/AppForm';
import SubmitButton from '../components/forms/SubmitButton';
import ProfileImageEdit from '../components/ProfileImageEdit';
import useAuth from '../auth/useAuth';
import FormSingleImagePicker from "../components/forms/FormSingleImagePicker";
import * as yup from "yup";
import me from "../api/me";

function EditProfileImage({ navigation }) {

    const { user, updateUser } = useAuth();

    const handleSubmit = async (values) => {
        const result = await me.updateProfileImage(values);
        if (!result.ok) return alert("Could not update user ");
        console.log(result)
        user.profileImage = result.data.data.profileImage;
        updateUser(user,result.data.token); 
        if (result.ok) return alert("Update successful ");
    }

    return (
      <View testID="edit-profile-image-container" style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.container}
        >
          <AppForm
            initialValues={{
              image: "",
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            <FormSingleImagePicker
              name="image"
              defaultImageUri={user.profileImage}
              style={styles.profileImage}
            />

            {/* <ProfileImageEdit
              name="image"
              imageUri={user.profileImage}
              style={styles.profileImage}
            /> */}
            <View style={styles.submit}>
              <SubmitButton title="Change profile image" />
            </View>
          </AppForm>
        </KeyboardAvoidingView>
      </View>
    );
}

const validationSchema = yup.object().shape({
  image: yup.string().required("Image is required"),
});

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