import React,{useState} from 'react';
import { Avatar } from 'react-native-paper';
import useAuth from '../../auth/useAuth';

const UserAvatar = ({size}) => {
    const { user } = useAuth();

    const defaultImage = require("../../assets/appIcon.png");
    const [imageError, setImageError] = useState(false);

    return (
        <Avatar.Image 
        size={size} 
        source={user.profileImage && !imageError?{ uri: user.profileImage }:defaultImage}
        onError={()=>setImageError(true)} 
        />
    );
};

export default UserAvatar;