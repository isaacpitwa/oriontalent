import { Image, View, StyleSheet } from "react-native";
import Screen from "../components/Screen";
import AppForm from "../components/forms/AppForm";
import AppFormField from "../components/forms/AppFormField";
import AppText from "../components/AppText";
import SubmitButton from "../components/forms/SubmitButton";
import routes from "../navigation/routes";
import recovery from "../api/passwordRecovery"
import * as yup from "yup";

function RecoveryDigits ({route, navigation}) {

    const { data } = route.params;
    
    const handleSubmit = async (values) => {
        let { digits }  = values;
        const result = await recovery.verifyDigits(data, digits);
        if(!result.ok) alert("Could not verify recovery digits");

        if(result.ok){
            navigation.navigate(routes.SETNEWPASSWORD, { data : data });
        }
    }

    return (
        <Screen  testID="recovery-digits-container" style={styles.container}>
            <View style={styles.logoContainer}>
                <Image style={styles.logo} source={require('../assets/orion_emptybg.png')}/>
            </View>
            <AppForm
                initialValues={{
                    digits : ""
                }}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
            >
                <View style={styles.banner}>
                    <AppText>Enter 6 digits sent to your email.</AppText>
                </View>
                <AppFormField
                    autoCapitalize="none"
                    autoCorrect={false}
                    icon="lock"
                    keyboardType="numeric"
                    placeholder="6 digits"
                    textContentType="password"
                    secureTextEntry
                    width="90%"
                    name="digits"
                    maxLength={6}
                />
                <View style={styles.submit}>
                    <SubmitButton title="Submit"/>
                </View>
            </AppForm>   
        </Screen>
    )
}
const validationSchema = yup.object().shape({
    digits: yup
        .string()
        .matches(/^\d{6}$/, 'Must be exactly 6 digits')
        .length(6, 'Must be exactly 6 characters')
        .required('Digits is required'),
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
export default RecoveryDigits;