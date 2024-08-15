import React from "react";
import { StyleSheet } from 'react-native'
import { Button } from "react-native-paper";
import colours from "../../config/colours";

function PaperButton({ title, onPress, style, colour = "primaryColour", type="contained", icon = null, disabled=false, testID="button",...extraProps}) {
  return (
    <Button
      testID={testID}
      disabled={disabled}
      mode={type}
      icon={icon}
      onPress={onPress}
      compact={true}
      style={[styles.button, style]}
      buttonColor={colours[colour]}
      {...extraProps}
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