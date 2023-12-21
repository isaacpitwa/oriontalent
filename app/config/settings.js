const settings = {
    dev:{
        apiUrl: "https://orion-backend-service-bdea5dfa160e.herokuapp.com/"
    },
    prod:{
        apiUrl: "https://orion-backend-service-bdea5dfa160e.herokuapp.com/"
    },
}

const getCurrentSettings = () => {
    if(__DEV__) return settings.dev;
    return settings.prod;
}

export default getCurrentSettings();