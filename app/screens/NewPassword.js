import { Image, View, StyleSheet } from "react-native";
import Screen from "../components/Screen";
import AppForm from "../components/forms/AppForm";
import AppFormField from "../components/forms/AppFormField";
import AppText from "../components/AppText";
import SubmitButton from "../components/forms/SubmitButton";
import * as yup from "yup";

import recovery from "../api/passwordRecovery";
import routes from "../navigation/routes";

function NewPassword({ route, navigation }) {
  const { data } = route.params;

  const handleSubmit = async (values) => {
    const result = await recovery.changePassword(
      values.oldPassword,
      values.newPassword
    );
    if (!result.ok) alert("Could not change Password");
console.log(result)
    if (result.ok) return alert("Update successful ");
  };

  return (
    <Screen testID="new-password-container" style={styles.container}>
      <AppForm
        initialValues={{
          newPassword: "",
          confirmPassword: "",
        }}
        validationSchema={validationSchema}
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
          name="oldPassword"
        />
        <AppFormField
          autoCapitalize="none"
          autoCorrect={false}
          icon="lock"
          placeholder="New Password"
          textContentType="password"
          secureTextEntry
          width="90%"
          name="newPassword"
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
            if (text !== values.password) {
              console.log("ppp");
              return alert("Passwords do not match");
            }
          }}
        />
        <View style={styles.submit}>
          <SubmitButton title="Update password" />
        </View>
      </AppForm>
    </Screen>
  );
}

const validationSchema = yup.object().shape({
  oldPassword: yup.string().required("Password is required"),
  newPassword: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("newPassword"), null], "Passwords must match")
    .required("Password is required"),
});

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  banner: {
    paddingBottom: 20,
  },
  submit: {
    flex: 1,
    flexDirection: "column",
    width: "100%",
    padding: 20,
  },
  logoContainer: {
    alignItems: "center",
  },
  logo: {
    width: 220,
    height: 220,
  },
});
export default NewPassword;
