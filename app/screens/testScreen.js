import React from 'react';
import { View, Text,StyleSheet } from 'react-native';

import Screen from '../components/Screen';

function teztScreen() {
  return (
    <Screen>
        <View style={styles.sec1}>
            <View style={styles.sec1_1}></View>
            <View style={styles.sec1_2}></View>
        </View>
    </Screen>   
  );
}

const styles = StyleSheet.create({
    sec1: {
        flex: 1,
        backgroundColor: "red",
        flexDirection: "column",
    },
    sec1_1:{
        flex: 1,
        backgroundColor: "blue",
        maxHeight: "10%"
    },
    sec1_2:{
        flex: 1,
        backgroundColor: "green"
    }
})

export default teztScreen;