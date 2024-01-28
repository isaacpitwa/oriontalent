const settings = {
    dev:{
        apiUrl: "http://192.168.11.54:3000/"
    },
    prod:{
        apiUrl: "http://192.168.11.54:3000/"
    },
}

const getCurrentSettings = () => {
    if(__DEV__) return settings.dev;
    return settings.prod;
}

export default getCurrentSettings();