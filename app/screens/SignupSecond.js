import { StyleSheet, View, Dimensions, KeyboardAvoidingView, FlatList } from "react-native";
import Button from "../components/PaperComponents/Button";

import colours from "../config/colours";
import Screen from "../components/Screen";
import AppButton from "../components/AppButton";
import AppText from "../components/AppText";
//TODO - fetch this from server later
import interests from "../util/types.json"



function SignupSecond(){

    return(
            <Screen style={styles.screenContainer}>
                <View style={styles.banner}>
                        <AppText>Select your skill</AppText>
                    </View>
                <FlatList 
                        data={interests}
                        numColumns={3}
                        renderItem={({item}) => (
                            <View style={{margin: 5}}>
                                <Button title={item.type}  style={styles.button} type="outlined"/>
                            </View>
                        )}
                        scrollEnabled={false}
                        keyExtractor={(item) => item.type}
                    />
            </Screen>
    )
}

const styles = StyleSheet.create({
    button : {
        fontSize: 10
    },
    container : {
        flex: 1,
    },
    screenContainer : {
        backgroundColor : colours.background,
        flex: 1,
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        width: "100%"
        
    },
    row : {
        flexDirection: "row"
    }
})

export default SignupSecond;