import React from "react";
import { useFormikContext } from "formik";
import { Avatar, IconButton, Text } from 'react-native-paper';

function SubmitButtonIcon({ icon, size }) {
  const { handleSubmit } = useFormikContext();
  
  return <IconButton icon={icon} size={size} onPress={handleSubmit} />;
}

export default SubmitButtonIcon;