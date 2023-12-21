<<<<<<< HEAD
import React, { useState, useEffect } from "react";
import { StyleSheet, View, KeyboardAvoidingView } from "react-native";
=======
import React, { useState } from "react";
import { StyleSheet, View, KeyboardAvoidingView, Platform } from "react-native";
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
import FormSingleImagePicker from "../components/forms/FormSingleImagePicker";
import * as yup from "yup";
import Screen from "../components/Screen";
import AppForm from "../components/forms/AppForm";
import AppText from "../components/AppText";
import AppFormField from "../components/forms/AppFormField";
import SubmitButton from "../components/forms/SubmitButton";
<<<<<<< HEAD
=======
import LocationPickModal from "../components/feed/LocationPickModal";
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
import routes from "../navigation/routes";
import authApi from "../api/auth";
import DropDownFormik from "../components/forms/DropDownFormik";
import defaultStyles from "../config/styles";
import useLocation from "../hooks/useLocation";
import geoLocationApi from "../api/geoLocation";
import UsernameForm from "../components/forms/UsernameForm";

function SignupFirst({ navigation }) {
  const [disabled, setDisabled] = useState(false);
  const location = useLocation();
  const [items, setItems] = useState([]);

<<<<<<< HEAD
  useEffect(() => {
    const fetchGeoLocationData = async () => {
      if (location) {
        console.log("selecting location: ", location);
        try {
          let res = await geoLocationApi.getGeoLocations(
            location.latitude,
            location.longitude
          );

          const locationData = res.data.map((place) => {
            return {
              label: place.name,
              value: place.name,
              id: place.geonameid,
            };
          });
          setItems(locationData);
        } catch (error) {
          console.log(error);
        }
      }
    };
    fetchGeoLocationData();
  }, [location]);

  const handleSubmit = async (values) => {
    setDisabled(true);
    let { email } = values;
    const result = await authApi.signup(values);
    console.log(result);
    if (!result.ok) alert("Could not register the user");

    if (result.ok) {
      navigation.navigate(routes.SIGNUPSECOND, { data: email });
    }
    setDisabled(false);
  };

  

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <AppForm
          initialValues={{
            image: "",
          }}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        >
          <View style={styles.banner}>
            <AppText>Sign up with Orion</AppText>
          </View>
          <FormSingleImagePicker name="image" style={{ borderRadius: 50 }} />
          <AppFormField
            autoCapitalize="none"
            autoCorrect={false}
            icon="at"
            keyboardType="email-address"
            placeholder="Email address"
            name="email"
            width="90%"
            textContentType="name"
          />
          <UsernameForm
            autoCapitalize="words"
            autoCorrect={false}
            icon="account"
            keyboardType="default"
            placeholder="Username"
            name="username"
            width="90%"
            textContentType="username"
          />
          <AppFormField
            autoCapitalize="words"
            autoCorrect={false}
            icon="account"
            keyboardType="default"
            placeholder="Full name"
            name="fullname"
            width="90%"
            textContentType="name"
          />
          <DropDownFormik
            name="location"
            placeholder="Your location"
            icon="map-marker"
            items={items}
            searchable={true}
            style={styles.dropDownStyle}
            placeholderStyle={styles.dropDownPlaceholderStyle}
            dropDownContainerStyle={styles.dropDownContainerStyle}
            searchContainerStyle={styles.searchContainerStyle}
            searchTextInputProps={styles.searchTextInputStyle}
          />
          <AppFormField
            autoCapitalize="none"
            autoCorrect={false}
            icon="lock"
            placeholder="Password"
            textContentType="password"
            secureTextEntry
            width="90%"
            name="password"
          />
          <View style={styles.submit}>
            <SubmitButton title="Next" disabled={disabled} />
          </View>
        </AppForm>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  username: yup.string().required("Username is required"),
  fullname: yup.string().required("Full Name is required"),
  location: yup.string().required("Location is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  image: yup.string().required("Image is required"),
=======
function SignupFirst({navigation}){
    const [disabled, setDisabled] = useState(false);
    const [locationmodalVisible, setLocationModalVisible] = useState(false);
    const closeLocationModal = () => setLocationModalVisible(!locationmodalVisible)
    const [seletedLocation, setSelectedLocation] = useState();

    const handleSubmit = async (values) => {
        setDisabled(true);
        let {email}  = values;
        const result = await authApi.signup(values);
        console.log(result);
        if(!result.ok) alert("Could not register the user");
        
        if(result.ok){
            navigation.navigate(routes.SIGNUPSECOND, { data : email });
        }
        setDisabled(false);
    }
    const selectedLocationCallback = (selectedLocationData) => {
        setSelectedLocation(selectedLocationData);
    }

    return(
            <Screen testID="SignupFirst">
                <KeyboardAvoidingView 
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
                    <AppForm
                        initialValues={{
                            image: ""
                        }}
                        onSubmit={handleSubmit}
                        validationSchema={validationSchema}
                    >
                        <View style={styles.banner}>
                            <AppText>Sign up with Orion</AppText>
                        </View>
                        <FormSingleImagePicker name="image" style={{ borderRadius: 50 }}/>
                        <AppFormField 
                            autoCapitalize="none"
                            autoCorrect={false}
                            icon="at"
                            keyboardType="email-address"
                            placeholder="Email address"
                            name="email"
                            width="90%"
                            textContentType="name"/>
                        <AppFormField 
                            autoCapitalize="words"
                            autoCorrect={false}
                            icon="account"
                            keyboardType="default"
                            placeholder="Full name"
                            name="fullname"
                            width="90%"
                            textContentType="name"/>
                        <AppFormField 
                            autoCapitalize="words"
                            autoCorrect={false}
                            icon="map-marker"
                            keyboardType="default"
                            placeholder="Your location"
                            name="location"
                            width="90%"
                            textContentType="name"/>
                        <AppFormField
                            autoCapitalize="none"
                            autoCorrect={false}
                            icon="lock"
                            placeholder="Password"
                            textContentType="password"
                            secureTextEntry
                            width="90%"
                            name="password"
                        />
                        <View style={styles.submit}>
                            <SubmitButton title="Next" disabled={disabled} />
                        </View>
                    </AppForm>
                    <LocationPickModal 
                        visible={locationmodalVisible}
                        onRequestClose={() => setLocationModalVisible(!locationmodalVisible)}
                        modalClose={closeLocationModal}
                        selectedLocationCallback={selectedLocationCallback}
                    />
                </KeyboardAvoidingView>
            </Screen>
    )
}

const validationSchema = yup.object().shape({
    email: yup.string().email('Please enter a valid email address').required('Email is required'),
    fullname: yup.string().required('Full Name is required'),
    location: yup.string().required('Location is required'),
    password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    image: yup.string().required('Image is required'),
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
});
const styles = StyleSheet.create({
  button: {},
  banner: {
    paddingBottom: 20,
  },
  container: {
    width: "100%",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  submit: {
    flex: 1,
    flexDirection: "column",
    width: "100%",
    padding: 20,
  },
  searchTextInputStyle: {
    borderWidth: 0,
    backgroundColor: defaultStyles.colours.light,
    height: 40,
    borderRadius: 50,
  },
  searchContainerStyle: {
    borderBottomWidth: 0,
  },
  dropDownContainerStyle: {
    backgroundColor: defaultStyles.colours.white,
    borderWidth: 0,
  },
  dropDownPlaceholderStyle: {
    fontSize: 20,
    fontFamily: Platform.OS === "android" ? "Roboto" : "Avenir",
    color: "grey",
  },
  dropDownStyle: {
    backgroundColor: defaultStyles.colours.light,
    borderWidth: 0,
  },
});

export default SignupFirst;
