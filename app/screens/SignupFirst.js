import React from "react";
import { StyleSheet, View, KeyboardAvoidingView, FlatList } from "react-native";
import FormSingleImagePicker from "../components/forms/FormSingleImagePicker";
import colours from "../config/colours";

import Screen from "../components/Screen";
import AppForm from "../components/forms/AppForm";
import AppText from "../components/AppText";
import AppFormField from "../components/forms/AppFormField";
import SubmitButton from "../components/forms/SubmitButton";
import Button from "../components/PaperComponents/Button";

import interests from "../util/types.json"


function SignupFirst(){
    return(
        <Screen style={styles.container}>
            <AppForm
                initialValues={{
                    image: ""
                }}
                onSubmit={() => console.log("Submit")}
            >
                <View style={styles.banner}>
                    <AppText>Sign up with Orion</AppText>
                </View>
                <FormSingleImagePicker name="image" />
                <AppFormField 
                    autoCapitalize="words"
                    autoCorrect={false}
                    icon="at"
                    keyboardType="default"
                    placeholder="Orion account name"
                    name="name"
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
                    textContentType="name"/>
                <FlatList 
                    data={interests}
                    numColumns={3}
                    renderItem={({item}) => (
                        <View style={{margin: 5}}>
                            <Button title={item.type} style={styles.button} type="outlined"/>
                        </View>
                    )}
                    scrollEnabled={false}
                    keyExtractor={(item) => item.type}
                />
                
                <View style={styles.submit}>
                    <SubmitButton title="Next"/>
                </View>
            </AppForm>
        </Screen>
    )
}

const styles = StyleSheet.create({
    button:{
        backgroundColor: colours.primaryColour,
    },
    banner:{
        paddingBottom: 20
    },
    container :{
        backgroundColor : colours.background,
        flex: 1,
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        width: "100%"
    },
    submit :{
        flex: 1,
        flexDirection: "column",
        width: "100%",
        padding: 20,
    }
})

export default SignupFirst;