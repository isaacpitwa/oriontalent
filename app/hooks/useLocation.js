import { useState, useEffect } from 'react';
import * as Location from 'expo-location'

export default useLocation = () => {
    const [location, setLocation] = useState();

    const getLocation = async () =>{
        console.log("Fetching Location: ")
        try {
            const { granted } = await Location.requestForegroundPermissionsAsync();
            if(!granted) return;
            const  loactionFetched= await Location.getLastKnownPositionAsync();
            if(!loactionFetched){ 
                setLocation({latitude:10.357 , longitude:10.357});
                return
            };
            const { latitude, longitude } = loactionFetched.coords;
            setLocation({latitude, longitude});
        } catch (error) {
            console.log(error);
        }

        
    }   
    useEffect(() => {
        getLocation();
    }, []);

    return location;
}
