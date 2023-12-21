import { Image, View, StyleSheet } from "react-native";
import Screen from "../components/Screen";
import AppForm from "../components/forms/AppForm";
import AppFormField from "../components/forms/AppFormField";
import AppText from "../components/AppText";
import SubmitButton from "../components/forms/SubmitButton";

import recovery from "../api/passwordRecovery"
import routes from "../navigation/routes";

function NewPassword ({route, navigation}) {
    
    const { data } = route.params;

    const handleSubmit = async (values) => {

        let { password }  = values;
        const result = await recovery.setNewPassword(data, password);

        if(!result.ok) alert("Could not request recovery digits");

        if(result.ok){
            navigation.navigate(routes.SIGNIN);
        }
    }

    return (
<<<<<<< HEAD
        <Screen  style={styles.container}>
=======
        <Screen  testID="new-password-container" style={styles.container}>
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
            <AppForm
                initialValues={{
                    password : "",
                    confirmPassword: ""
                }}
                onSubmit={handleSubmit}
            >
                <AppFormField
                    autoCapitalize="none"
                    autoCorrect={false}
                    icon="lock"
                    placeholder="Old Password"
                    textContentType="password"
                    secureTextEntry
                    width="90%"
                    name="password"
                />
                <AppFormField
                    autoCapitalize="none"
                    autoCorrect={false}
                    icon="lock"
                    placeholder="New Password"
                    textContentType="password"
                    secureTextEntry
                    width="90%"
                    name="password"
                />
                <AppFormField
                    autoCapitalize="none"
                    autoCorrect={false}
                    icon="lock"
                    placeholder="Confirm new Password"
                    textContentType="password"
                    secureTextEntry
                    width="90%"
                    name="confirmPassword"
                    onChangeText={(text) => {
                        if(text !== values.password){
                            return alert("Passwords do not match");
                        }
                    }}
                />
                <View style={styles.submit} >
                    <SubmitButton title="Update password"/>
                </View>
            </AppForm>   
        </Screen>
    )
}

const styles = StyleSheet.create({
    container :{
        width: "100%",
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    banner:{
        paddingBottom: 20
    },
    submit :{
        flex: 1,
        flexDirection: "column",
        width: "100%",
        padding: 20,
    },
    logoContainer: {
        alignItems: "center"
    },
    logo: {
        width: 220,
        height: 220,
    },
})
export default NewPassword;