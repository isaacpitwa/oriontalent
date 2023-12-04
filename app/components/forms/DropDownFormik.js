import DropDownPicker from "react-native-dropdown-picker";
import { useFormikContext, useField } from "formik";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, {useState} from "react";
import { View, StyleSheet } from "react-native";
import defaultStyles from "../../config/styles";

const DropDownFormik = ({ icon, searchable, width = "90%",  ...props }) => {
  const [openProvider, setOpenProvider] = useState(false);
  const { setFieldValue } = useFormikContext();
  const [field] = useField(props);


  return (
    <View style={[styles.container, { width }]}>
      {icon && (
        <MaterialCommunityIcons
          name={icon}
          size={20}
          color={defaultStyles.colours.medium}
          style={styles.icon}
        />
      )}
      <View style={styles.dropDownContainer}>
        <DropDownPicker
          {...field}
          {...props}
          searchable={searchable}
          value={field.value}
          open={openProvider}
          setOpen={setOpenProvider}
          setValue={(val) => {
            setFieldValue(field.name, val());
          }}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: defaultStyles.colours.light,
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginVertical: 10,
    zIndex: 100,
  },
  icon: {
    margin: 0,
  },
  dropDownContainer:{ flex: 1 }
});

export default DropDownFormik;
