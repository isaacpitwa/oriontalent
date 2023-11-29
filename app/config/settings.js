import Constants from "expo-constants"

const settings = {
    dev:{
        apiUrl: "http://192.168.1.147:3000"
    },
    staging:{
        apiUrl: "https://orion-backend-service-bdea5dfa160e.herokuapp.com/"
    },
    prod:{
        apiUrl: "https://orion-backend-service-bdea5dfa160e.herokuapp.com/"
    },
}

const getCurrentSettings = () => {
    console.log("Constants.easConfig.releaseChannel ", Constants.easConfig.releaseChannel)
    console.log("Constants.manifest2.extra.BUILD_PROFILE ", JSON.stringify(Constants))
    console.log("process.env.BUILD_PROFILE ",  process.env.BUILD_PROFILE)
    console.log("__DEV__ ", __DEV__)
    console.log(" process.env.API_URL ",  process.env.API_URL)
    console.log(" process.env.ENVR ",  process.env.ENVR)
    if(__DEV__ && Constants.easConfig.releaseChannel === 'development') return settings.staging;
    if(__DEV__) return settings.dev;
    return settings.prod;
}

export default getCurrentSettings();