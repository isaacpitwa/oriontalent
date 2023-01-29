import { StyleSheet, View, Dimensions, KeyboardAvoidingView } from "react-native";

import colours from "../config/colours";
import Screen from "../components/Screen";
import AppButton from "../components/AppButton";

//TODO - fetch this from server later
const data = require('../util/types');

const { width } = Dimensions.get("window")

const calcTileDimensions = (deviceWidth, tpr) => {
    const margin = deviceWidth / (tpr * 10);
    const size = (deviceWidth - margin * (tpr * 2)) / tpr;
    return { size, margin };
};

function SignupSecond(){
    console.log(width)
    const {size, margin} = calcTileDimensions(width, 3);

    const rows = data.reduce(function (rows, key, index) { 
        return (index % 2 == 0 ? rows.push([key]) 
        : rows[rows.length-1].push(key)) && rows;
    }, []);
    
    console.log(...AppButton.  rows)

    return(
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}>
            <Screen style={styles.screenContainer}>
                {rows.map((item) => (
                    item.map((i, index) => (
                        <View  key={index}>
                            <AppButton title={i.type} style={[styles.button, {width: size, height: size, marginHorizontal: margin}]} />
                        </View>
                    ))
                    
                ))}
            </Screen>
        </KeyboardAvoidingView>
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
        // backgroundColor : colours.background,
        // padding:10,
        // flex: 4,
        // flexDirection: "column",
        // justifyContent: "flex-start",
        // alignItems: "center"
        flex: 4,
        marginHorizontal: "auto",
        
    },
    row : {
        flexDirection: "row"
    }
})

export default SignupSecond;