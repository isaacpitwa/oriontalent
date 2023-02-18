import React from "react";
import { StyleSheet, View, KeyboardAvoidingView, FlatList, ScrollView, Text } from "react-native";
import FormSingleImagePicker from "../components/forms/FormSingleImagePicker";
import colours from "../config/colours";
import Button from "../components/PaperComponents/Button";

import Screen from "../components/Screen";
import AppForm from "../components/forms/AppForm";
import AppText from "../components/AppText";
import AppFormField from "../components/forms/AppFormField";
import SubmitButton from "../components/forms/SubmitButton";

import interests from "../util/types.json"

function SignupFirst(){
    const numColumns = Math.ceil(interests.length / 5);

    return(
        // <ScrollView
        // disableVirtualization
        // showsVerticalScrollIndicator={false}
        // showsHorizontalScrollIndicator={false}
        // contentContainerStyle={{ paddingVertical: 20, backgroundColor: colours.background}}
        // >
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
                    {/* <View style={styles.banner}>
                        <AppText>Select your skills</AppText>
                    </View> */}
                    {/* <ScrollView
                        horizontal
                        showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingVertical: 20 }}>
                        <FlatList
                            scrollEnabled={false}
                            contentContainerStyle={{
                            alignSelf: 'flex-start',
                            }}
                            numColumns={numColumns}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            data={interests}
                            renderItem={({item}) => (
                                <View style={{margin: 5}}>
                                    <Button title={item.type}  style={styles.button} type="outlined"/>
                                </View>
                            )}
                        />
                        </ScrollView> */}
                    <View style={styles.submit}>
                        <SubmitButton title="Next"/>
                    </View>
                </AppForm>
            </Screen>
            // </ScrollView>
    )
}

const styles = StyleSheet.create({
    button:{
    },
    banner:{
        paddingBottom: 20
    },
    container :{
        // backgroundColor : colours.background,
        // flex: 1,
        // flexDirection: "column",
        // justifyContent: "center",
        // alignItems: "center",
        // width: "100%"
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