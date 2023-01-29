import React from "react";
import { Modal, View } from 'react-native'

function AppModal({
        children, 
        animation = "slide", 
        transparent = true, 
        visibility = false,
        handleClose
}){
    return(
        <Modal
            animationType={animation}
            transparent={transparent}
            visible={visibility}
            onRequestClose={handleClose}
        >
            {children}
        </Modal>
    )
}

export default AppModal