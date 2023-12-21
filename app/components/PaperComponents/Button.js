import React from "react";
import { StyleSheet } from 'react-native'
import { Button } from "react-native-paper";
import colours from "../../config/colours";

<<<<<<< HEAD
function PaperButton({ title, onPress, style, colour = "primaryColour", type="contained", icon = null, disabled=false}) {
  return (
    <Button
=======
function PaperButton({ title, onPress, style, colour = "primaryColour", type="contained", icon = null, disabled=false, testID="button"}) {
  return (
    <Button
      testID={testID}
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
      disabled={disabled}
      mode={type}
      icon={icon}
      onPress={onPress}
      compact={true}
      style={[styles.button, {backgroundColor: colours[colour]}, style]}
    >
      {title}
    </Button>
  );
}

const styles = StyleSheet.create({
    button: {
        fontSize: 50,
    }
});

export default PaperButton;