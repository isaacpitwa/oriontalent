import React from "react";
import { Modal, SafeAreaView } from 'react-native'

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
            testID="modal"
        >
            <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }}>
                {children}
            </SafeAreaView>
        </Modal>
    )
}

export default AppModal