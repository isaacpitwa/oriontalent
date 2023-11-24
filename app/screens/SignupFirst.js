import React, { useState } from "react";
import { StyleSheet, View, KeyboardAvoidingView, Platform } from "react-native";
import FormSingleImagePicker from "../components/forms/FormSingleImagePicker";
import colours from "../config/colours";
import Button from "../components/PaperComponents/Button";

import Screen from "../components/Screen";
import AppForm from "../components/forms/AppForm";
import AppText from "../components/AppText";
import AppFormField from "../components/forms/AppFormField";
import SubmitButton from "../components/forms/SubmitButton";
import LocationPickModal from "../components/feed/LocationPickModal";
import routes from "../navigation/routes";
import useAuth from "../auth/useAuth";
import authApi from "../api/auth";


function SignupFirst({navigation}){
    const [disabled, setDisabled] = useState(false);
    const [locationmodalVisible, setLocationModalVisible] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState();

    const handleSubmit = async (values) => {
        setDisabled(true);
        let {email}  = values;
        const result = await authApi.signup(values);
        console.log(result);
        if(!result.ok) alert("Could not register the user");
        
        if(result.ok){
            navigation.navigate(routes.SIGNUPSECOND, { data : email });
        }
        setDisabled(false);
    }


    const closeLocationModal = () => {
        setLocationModalVisible(!locationmodalVisible);
    }
    const handleLocationSelect = () => {
        setLocationModalVisible(!locationmodalVisible);
    }

    const seletedLocation = (selectedLocationData) => {
        setSelectedLocation(selectedLocationData);
    }

    return(
            <Screen testID="SignupFirst">
                <KeyboardAvoidingView 
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
                    <AppForm
                        initialValues={{
                            image: ""
                        }}
                        onSubmit={handleSubmit}
                    >
                        <View style={styles.banner}>
                            <AppText>Sign up with Orion</AppText>
                        </View>
                        <FormSingleImagePicker name="image" style={{ borderRadius: 50 }}/>
                        <AppFormField 
                            autoCapitalize="none"
                            autoCorrect={false}
                            icon="at"
                            keyboardType="email-address"
                            placeholder="Email address"
                            name="email"
                            width="90%"
                            textContentType="name"/>
                        <AppFormField 
                            autoCapitalize="words"
                            autoCorrect={false}
                            icon="account"
                            keyboardType="default"
                            placeholder="Full name"
                            name="fullname"
                            width="90%"
                            textContentType="name"/>
                        <AppFormField 
                            autoCapitalize="words"
                            autoCorrect={false}
                            icon="map-marker"
                            keyboardType="default"
                            placeholder="Your location"
                            name="location"
                            width="90%"
                            // onPressIn={handleLocationSelect}
                            // value={selectedLocation ? selectedLocation.name : ""}
                            textContentType="name"/>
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
                            <SubmitButton title="Next" disabled={disabled} />
                        </View>
                    </AppForm>
                    {/* <LocationPickModal 
                        visible={locationmodalVisible}
                        onRequestClose={() => setLocationModalVisible(!locationmodalVisible)}
                        modalClose={closeLocationModal}
                        seletedLocation={seletedLocation}
                    /> */}
                </KeyboardAvoidingView>
            </Screen>
    )
}

const styles = StyleSheet.create({
    button:{
    },
    banner:{
        paddingBottom: 20
    },
    container :{
        width: "100%",
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    submit :{
        flex: 1,
        flexDirection: "column",
        width: "100%",
        padding: 20,
    }
})

export default SignupFirst;