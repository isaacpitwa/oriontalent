import React from 'react';
import { IconButton } from 'react-native-paper';
import Octicons from '@expo/vector-icons/Octicons';
const ShareIconButton = ({color='#000'}) => {
    return (
        <IconButton 
            icon={()=><Octicons name="share" size={20} color={color}  />} 
            color={color} 
            size={18} 
            style={{ marginRight: 0 }}
            onPress={()=>console.log("Share")}
        />
    );
};

export default ShareIconButton;