import { useContext } from 'react';
import jwtDecode from 'jwt-decode';

import AuthContext from './context';
import authStorage from './storage';

const useAuth = () => {
    const { user, setUser } = useContext(AuthContext);

    const logIn = (authToken) => {
        const user = jwtDecode(authToken);
        setUser(user);
        console.log("User decoded on Login: ", user);
        authStorage.storeToken(authToken);
    };

    const logOut = () => {
        setUser(null);
        authStorage.removeToken();
    };

    const updateUser = (user,token="") => {
        setUser(user);
        authStorage.storeToken(token);
    }

    return { user, setUser, logIn, logOut, updateUser };
};

export default useAuth;