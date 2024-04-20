import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import defaultStyles from "../../config/styles";
import AppFormField from "./AppFormField";
import authApi from "../../api/auth";
import { useDebouncedCallback } from "use-debounce";
import AppText from "../AppText";

const UsernameForm = ({ width = "90%", ...props }) => {
  const [exist, setExist] = useState(null);
  const [errorText, setErrorText] = useState(null);

  const checkUsername = async (username) => {
    const result = await authApi.usernameExist(username);
    if (!result.ok) setErrorText("Could not validate the username");
    if (result.ok) {
      console.log(result.data);
      if (result.data.usernameExists) {
        setExist(true);
        setErrorText("Username exist");
      } else {
        setExist(false);
        setErrorText("Username doesn't exist");
      }
    }
  };

  const debounced = useDebouncedCallback((value) => {
    checkUsername(value);
  }, 500);

 

  return (
    <View style={{ width }}>
      <AppFormField
        {...props}
        userExist={(val) => {
          if (val) {
            debounced(val);
          } else {
            setExist(null);
          }
        }}
      />
      {errorText && (
        <View style={styles.viewStyle}>

          <MaterialCommunityIcons
            name={!exist ?  "check-circle": "close-circle" }
            size={20}
            color={defaultStyles.colours.medium}
            style={[styles.icon, !exist ? styles.success : styles.error]}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  error: {
    color: "red",
  },
  success: {
    color: "green",
  },
  viewStyle: {
    marginHorizontal: 10,
    flexDirection: "row",
    position:"absolute",
    right:0,
    top:18
  },
  icon: {
    margin: 5,
  },
});
export default UsernameForm;
