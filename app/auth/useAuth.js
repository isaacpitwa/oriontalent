import { useContext } from 'react';
import jwtDecode from 'jwt-decode';

import AuthContext from './context';
import authStorage from './storage';

const useAuth = () => {
    const { user, setUser, isCreator, setIsCreator } = useContext(AuthContext);

    const logIn = (authToken) => {
        const user = jwtDecode(authToken);
        setUser(user);
        authStorage.storeToken(authToken);
    };

    const setCreatorStatus = (isCreatorStatus) => {
        setIsCreator(isCreatorStatus);
    }

    const logOut = () => {
        setUser(null);
        authStorage.removeToken();
    };

    return { user, setUser, logIn, logOut, isCreator, setCreatorStatus  };
};

export default useAuth;