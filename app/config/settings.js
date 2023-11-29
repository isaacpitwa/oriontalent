import Constants from "expo-constants"

const settings = {
    dev:{
        apiUrl: "http://192.168.1.147:3000"
    },
    staging:{
        apiUrl: "http://192.168.1.147:3000"
    },
    prod:{
        apiUrl: "http://192.168.1.147:3000"
    },

}

const getCurrentSettings = () => {
    console.log("current values are ", Constants.manifest2.releaseChannel)
    console.log("__DEV__ ", __DEV__)
    if(__DEV__) return settings.dev;
    if(Constants.manifest.releaseChannel === 'staging') return settings.staging;
    return settings.prod;
}

export default getCurrentSettings();