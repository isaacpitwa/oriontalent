import { useContext } from 'react';
import jwtDecode from 'jwt-decode';

import AuthContext from './context';
import authStorage from './storage';

const useAuth = () => {
    const { user, setUser } = useContext(AuthContext);

    const logIn = (authToken) => {
        const user = jwtDecode(authToken);
        setUser(user);
        authStorage.storeToken(authToken);
    };

    const logOut = () => {
        setUser(null);
        authStorage.removeToken();
    };

<<<<<<< HEAD
=======
    const updateUser = (user) => {
        setUser(user);
        authStorage.storeToken(user.token);
    }

>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
    return { user, setUser, logIn, logOut  };
};

export default useAuth;