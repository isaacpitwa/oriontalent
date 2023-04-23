import { useState } from 'react'
import { StyleSheet, View, Dimensions, KeyboardAvoidingView, FlatList } from "react-native";
import Button from "../components/PaperComponents/Button";

import colours from "../config/colours";
import Screen from "../components/Screen";
import AppText from "../components/AppText";
import AppModal from '../components/AppModal';
//TODO - fetch this from server later
import interests from "../util/types.json"

// TODO - users should be able to select modal content as normal
// API layer

function SignupSecond({route, navigation}){

    const { data } = route.params;
    console.log("data from params :" + data);

    const [selectedTypes, setSelect] = useState([]);
    const [disable, setDisable] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const [modalConten, setModalContent ] = useState([]);

    const showModal = () => setModalVisible(true);
    const hideModal = () => setModalVisible(false);

    const handlePressed = (type) => {
        if (selectedTypes.includes(type)) {

            setSelect(selectedTypes.filter((item) => item !== type));
            setDisable(false);

        } else if (selectedTypes.length < 3) {
            
            setSelect([...selectedTypes, type]);
            if (selectedTypes.length + 1 === 3) {
                setDisable(true);
            }
        }
        if(interests.find((item) => item.type === type).subTypes.length > 0
            && !selectedTypes.includes(type)
        ){
            setModalContent(interests.find((item) => item.type === type).subTypes);
            showModal();
            console.log("show modal");
        }
        
    };
    return(
            <Screen style={styles.screenContainer}>

                <AppModal  visibility={modalVisible}  handleClose={hideModal} >
                    <View style={styles.modalContainer}>
                        <View style={styles.modalContent}>
                            <FlatList
                                data={modalConten}
                                numColumns={4}
                                renderItem={({item}) => (
                                    <Button title={item} style={styles.button} type="contained" />
                                )}
                            />
                        </View>
                        <View style={styles.modalFooter}>
                            <Button title="Close" onPress={hideModal} type='contained' />
                        </View>
                    </View>
                </AppModal>

                <View style={styles.banner}>
                    <AppText>Select your skills</AppText>
                </View>
                <View style={styles.flatlist}>
                    <FlatList 
                            
                            data={interests}
                            numColumns={3}
                            renderItem={({item}) => {
                                return(
                                    <Button
                                        title={item.type}
                                        style={styles.button}
                                        disabled={disable && !selectedTypes.includes(item.type)}
                                        onPress={() => handlePressed(item.type)}
                                        type={selectedTypes.includes(item.type) ? "contained" : "outlined"}
                                    />
                                )
                                
                            }}
                            scrollEnabled={false}
                            keyExtractor={(item) => item.type}
                        />
                </View>
                <View style={styles.bottomContainer}>
                    <View style={styles.bottomRight}>
                        <Button title="Create Profile" style={styles.CreateButton} type="contained"/>
                    </View>
                </View>
            </Screen>
    )
}

const styles = StyleSheet.create({
    banner:{
        margin: 10,
    },
    button : {
        margin: 10,
        fontSize: 10, 
        backgroundColor: colours.primary,
        color: colours.black,
    },
    bottomContainer: {
        width: "90%",
        flexDirection: "row",
    },
    bottomRight: {
        flex: 1,
        width: "90%",
    },
    bottmButton : {
        backgroundColor: colours.danger,
    },
    CreateButton:{
        
    },
    flatlist:{
        margin: 0,
        padding: 0,
        height: "60%",
    },
    modalContainer : {
        height: "50%",
        flexDirection: "column",
        justifyContent: "flex-end",
        alignItems: "center",
        margin: 10,
        borderRadius: 30,
        backgroundColor: colours.tertiaryColour,
        shadowOpacity: 0.25,
    },
    modalContent : {
        flex: 1,
    },
    modalFooter:{
        margin: 10,
        width: "70%",
    },
    screenContainer : {
        backgroundColor : colours.background,
        flex: 1,
        flexDirection: "column",
        alignItems: 'center',
        justifyContent: 'flex-start',
        borderColor: colours.primary,
    },
    row : {
        flexDirection: "row"
    }
})

export default SignupSecond;