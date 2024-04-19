import React, { useState } from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';
import * as yup from 'yup';

import AppForm from '../components/forms/AppForm';
import AppFormField from '../components/forms/AppFormField';
import SubmitButton from '../components/forms/SubmitButton';

import useAuth from '../auth/useAuth';
import me from '../api/me';

function EditDetails({ navigation }) {

    const { user, updateUser } = useAuth();


    const handleSubmit = async (values) => {
        const result = await me.updateProfile(values);
        if (!result.ok) return alert("Could not update user ");
        user.fullname = values.fullname;
        user.location = values.location;
        updateUser(user,result.data.token);
        if (result.ok) return alert("Update successful ");

    }

    return (
      <View style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.container}
        >
          <AppForm
            initialValues={{
              fullname: user.fullname,
              location: user.location,
            }}
            onSubmit={handleSubmit}
            validationSchema={validationProfileSchema}
          >
            <AppFormField
              autoCapitalize="none"
              autoCorrect={false}
              icon="account"
              keyboardType="default"
              placeholder="Full name"
              name="fullname"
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
            <SubmitButton title="Update" />
          </AppForm>
        </KeyboardAvoidingView>
      </View>
    );
}


const validationProfileSchema = yup.object().shape({
  location: yup.string().required("Location is required"),
  fullname: yup
    .string()
    .required("Full Name is required"),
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