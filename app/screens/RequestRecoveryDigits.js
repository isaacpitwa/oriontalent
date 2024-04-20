import { Image, View, StyleSheet } from "react-native";
import * as yup from "yup";
import Screen from "../components/Screen";
import AppForm from "../components/forms/AppForm";
import AppFormField from "../components/forms/AppFormField";
import AppText from "../components/AppText";
import SubmitButton from "../components/forms/SubmitButton";

import recovery from "../api/passwordRecovery"
import routes from "../navigation/routes";
import { Button } from "react-native-paper";

function RequestRecoveryDigits ({navigation}) {
    
    const handleSubmit = async (values) => {
        let { email }  = values;
        const result = await recovery.requestDigits(email);

        if(!result.ok) alert("Could not request recovery digits");

        if(result.ok){
            navigation.navigate(routes.RECOVERYDIGITS, { data : email });
        }
    }

    return (
        <Screen testID="container" style={styles.container}>
            <View style={styles.logoContainer}>
                <Image style={styles.logo} source={require('../assets/orion_emptybg.png')}/>
            </View>
            <AppForm
                initialValues={{
                    email : ""
                }}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
            >
                <View style={styles.banner}>
                    <AppText>Enter your email.</AppText>
                </View>
                <AppFormField
                    autoCapitalize="none"
                    autoCorrect={false}
                    icon="at"
                    keyboardType="email-address"
                    placeholder="Enter your email."
                    textContentType="name"
                    width="90%"
                    name="email"
                />
                <View style={styles.submit}>
                    <SubmitButton title="Request recovery digits"/>
                    <Button
                     icon={"arrow-left"}
                     onPress={() => navigation.navigate(routes.SIGNIN)}
                     textColor="black"
                     style={{
                            backgroundColor: "transparent",
                            marginTop: 10
                     }}>Back to sign in</Button>
                </View>
                
            </AppForm>
        </Screen>
    )
}

const validationSchema = yup.object().shape({
    email: yup
        .string()
        .email('Please enter a valid email address')
        .required('Email is required'),
});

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
export default RequestRecoveryDigits;