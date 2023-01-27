import { StyleSheet, View, KeyboardAvoidingView } from "react-native";

import colours from "../config/colours";
import Screen from "../components/Screen";
import AppButton from "../components/AppButton";

//TODO - fetch this from server later
const data = require('../util/types');


function SignupSecond(){
    return(
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}>
            <Screen style={styles.screenContainer}>
                {data.map((item) => (
                    <View key={item.type.subType}>
                        <AppButton title={item.type} />
                    </View>
                ))}
            </Screen>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    screenContainer :{
        backgroundColor : colours.background,
        padding:10,
        flex: 1,
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center"
    }
})

export default SignupSecond;