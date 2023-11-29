
import colours from './colours';
import { Platform } from 'react-native';

export default {
    colours,
    text:{
        fontSize: 20,
        fontFamily: Platform.OS === "android" ? "Roboto" : "Avenir",
        color: colours.dark
    }
};
