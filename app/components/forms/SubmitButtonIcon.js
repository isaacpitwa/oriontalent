import React from "react";
import { useFormikContext } from "formik";
import { Avatar, IconButton, Text } from 'react-native-paper';

function SubmitButtonIcon({ icon, size, testID ="submit-button" }) {
  const { handleSubmit } = useFormikContext();
  
  return <IconButton testID={testID}  accessibilityLabel="submit-button" icon={icon} size={size} onPress={handleSubmit} />;
}

export default SubmitButtonIcon;