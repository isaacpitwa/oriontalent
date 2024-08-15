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
import CONFIG from '../util/Config';
// TODO - users should be able to select modal content as normal

const { height, width } = Dimensions.get('screen')
function SignupSecond({ route, navigation }) {

    const { data } = route.params || 'isaacpitwa200@gmail.com';
    const auth = useAuth();
    const [categories, setCategories] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedTypes, setSelect] = useState([]);
    const [disable, setDisable] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const [modalConten, setModalContent] = useState([]);

    const showModal = () => setModalVisible(true);
    const hideModal = () => setModalVisible(false);

    useEffect(() => {
        const fetchCategories = async () => {
            setLoading(true);
            const fetchedCategories = await categoriesApi.getCategories();
            const { data } = fetchedCategories;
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
        if (categories.find((item) => item.type === type).subTypes.length > 0
            && !selectedTypes.includes(type)
        ) {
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
            if (!result.ok) {
                console.log("Could not update categories");
                return; // return early from the function if there was an error
            }
            let { data } = result
            if (result.ok) {
                const user = await me.getuser(data, email)
                auth.logIn(user.data);
            }
        } catch (error) {
            console.error("Error creating profile: ", error);
        }
    }

    return (
        <Screen testID="screen-container" style={styles.screenContainer}>
            <AppModal visibility={modalVisible} handleClose={hideModal} >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <FlatList
                            data={modalConten}
                            numColumns={3}
                            renderItem={({ item }) => (
                                <Button
                                    title={item}
                                    style={styles.button}
                                    onPress={() => handleSubCategoriesPress(item)}
                                    type={selectedTypes.includes(item) ? "contained" : "outlined"}
                                    icon={() => CONFIG.CATEGORY_TO_ICON[item.type] || CONFIG.DEFAULT_CATEGORY_ICON}
                                    colour={selectedTypes.includes(item) ? 'primaryColour' : 'transparent'}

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
                <AppText style={{
                    fontSize: 18,
                    fontWeight: "bold",
                }}>Select your skills</AppText>
                <AppText style={{
                    fontSize: 14,
                    color: 'gray'
                }}>Choose up to 3 categories.</AppText>
            </View>
            <View style={styles.flatlist}>
                <FlatList
                    data={categories}
                    // numColumns={3}
                    renderItem={({ item }) => {
                        return (
                            <Button
                                title={item.type}
                                style={{ ...styles.button, }}
                                disabled={disable && !selectedTypes.includes(item.type)}
                                onPress={() => handlePressed(item.type)}
                                type={selectedTypes.includes(item.type) ? "contained" : "outlined"}
                                icon={() =>  selectedTypes.includes(item.type) ? CONFIG.CATEGORY_TO_ICON_SELECTED[item.type]:CONFIG.CATEGORY_TO_ICON[item.type] || CONFIG.DEFAULT_CATEGORY_ICON}
                                colour={selectedTypes.includes(item.type) ? 'primaryColour' : 'transparent'}
                                contentStyle={{ paddingHorizontal: 8 }}
                                textColor={ selectedTypes.includes(item.type) ? 'white' : 'black' }
                            />
                        )

                    }}
                    scrollEnabled={true}
                    keyExtractor={(item) => item.type}
                    contentContainerStyle={{
                        flexDirection: 'row',
                        flexWrap: 'wrap'
                    }}

                />
            </View>
            <View style={styles.bottomContainer}>
                <Button testID="create-profile-btn" title="Create Profile" style={styles.CreateButton} type="contained" onPress={() => createProfile(data)} disabled={selectedTypes.length === 0} />
            </View>
        </Screen>
    )
}

const styles = StyleSheet.create({
    banner: {
        margin: 10,
    },
    button: {
        margin: 4,
        fontSize: 10,
    },
    bottomContainer: {
        flexDirection: "column",
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 18,
    },
    // bottomRight: {
    //     flex: 1,
    //     width: "90%",
    // },
    bottmButton: {
        backgroundColor: colours.danger,
    },
    CreateButton: {
        width:width*0.8
    },
    flatlist: {
        margin: 0,
        padding: 0,
        height: height * 0.8,
        paddingTop: 18,
    },
    modalContainer: {
        height: "60%",
        flexDirection: "column",
        justifyContent: "flex-end",
        alignItems: "center",
        margin: 10,
        borderRadius: 30,
        backgroundColor: colours.white,
        shadowOpacity: 0.25,
    },
    modalContent: {
        flex: 1,
        padding: 20
    },
    modalFooter: {
        margin: 10,
        width: "70%",
    },
    screenContainer: {
        backgroundColor: colours.background,
        flex: 1,
        // flexDirection: "column",
        // alignItems: 'center',
        // justifyContent: 'flex-start',
        borderColor: colours.primary,
        paddingHorizontal: 4,
    },
    row: {
        flexDirection: "row"
    }
})

export default SignupSecond;