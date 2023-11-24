import { useState, useEffect } from 'react'
import { StyleSheet, View, Dimensions, KeyboardAvoidingView, FlatList } from "react-native";
import Button from "../components/PaperComponents/Button";

import colours from "../config/colours";
import Screen from "../components/Screen";
import AppText from "../components/AppText";
import AppModal from '../components/AppModal';
import categoriesApi from "../api/categories";
import useAuth from "../auth/useAuth";
import auth from '../api/auth';
import useApi from "../hooks/useApi";
import me from '../api/me';
// TODO - users should be able to select modal content as normal

function SignupSecond({route, navigation}){

    const { data } = route.params;
    const auth = useAuth();
    const [categories, setCategories] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedTypes, setSelect] = useState([]);
    const [disable, setDisable] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const [modalConten, setModalContent ] = useState([]);

    const showModal = () => setModalVisible(true);
    const hideModal = () => setModalVisible(false);

    useEffect(() => {
        const fetchCategories = async () => {
            setLoading(true);
            const fetchedCategories = await categoriesApi.getCategories();
            const {data} = fetchedCategories;
            setCategories(data);
            setLoading(false);
        }
        fetchCategories();
    }, []);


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
        if(categories.find((item) => item.type === type).subTypes.length > 0
            && !selectedTypes.includes(type)
        ){
            setModalContent(categories.find((item) => item.type === type).subTypes);
            showModal();
        }
        
    };

    const handleSubCategoriesPress = (type) => {
        if (selectedTypes.includes(type)) {

            setSelect(selectedTypes.filter((item) => item !== type));
            setDisable(false);

        } else if (selectedTypes.length < 3) {
            
            setSelect([...selectedTypes, type]);
            if (selectedTypes.length + 1 === 3) {
                setDisable(true);
            }
        }
    }

    const createProfile = async (email) => {
        try {
            const result = await categoriesApi.updateCategories(email, selectedTypes);
            console.log("RESULT ", result);
            if(!result.ok){
                console.log("Could not update categories");
                return; // return early from the function if there was an error
            }
            let { data } = result
            console.log(data)
            if(result.ok){
                const user = await me.getuser(data, email)
                auth.logIn(user.data);
            } 
        } catch (error) {
            console.error("Error creating profile: ", error);
        }
    }

    return(
            <Screen  testID="screen-container" style={styles.screenContainer}>
                <AppModal  visibility={modalVisible}  handleClose={hideModal} >
                    <View style={styles.modalContainer}>
                        <View style={styles.modalContent}>
                            <FlatList
                                data={modalConten}
                                numColumns={3}
                                renderItem={({item}) => (
                                    <Button 
                                        title={item} 
                                        style={styles.button} 
                                        onPress={() => handleSubCategoriesPress(item)}
                                        type={selectedTypes.includes(item) ? "contained" : "outlined"}
                                    />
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
                            
                            data={categories}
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
                            scrollEnabled={true}
                            keyExtractor={(item) => item.type}
                        />
                </View>
                <View style={styles.bottomContainer}>
                    <View style={styles.bottomRight} testID="create-profile-btn">
                        <Button   title="Create Profile" style={styles.CreateButton} type="contained" onPress={() => createProfile(data)}/>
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
        height: "75%",
    },
    modalContainer : {
        height: "60%",
        flexDirection: "column",
        justifyContent: "flex-end",
        alignItems: "center",
        margin: 10,
        borderRadius: 30,
        backgroundColor: colours.white,
        shadowOpacity: 0.25,
    },
    modalContent : {
        flex: 1,
        padding:20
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