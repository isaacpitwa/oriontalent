import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Modal, TouchableWithoutFeedback, Pressable, Dimensions  } from 'react-native';
import { Avatar, IconButton, Text } from 'react-native-paper';
import AppForm from '../components/forms/AppForm';
import FormMultipleImagePicker from '../components/forms/FormMultipleImagePicker';
import AppTextInput from '../components/AppTextInput';
import colours from '../config/colours';

import Screen from '../components/Screen';

function textScreen() {
    const [modalVisible, setModalVisible] = useState(false);
    const [text, setText] = useState('');
    const [wordCount, setWordCount] = useState(0); 

    const [cameraVisible, setCameraVisible] = useState(false);
    const [height, setHeight] = useState(0); // dynamic height initialized to 0

    const cameraClicked = () => {
        setCameraVisible(!cameraVisible);
    }

    const handleTextChange = (inputText) => {
        const words = inputText.trim().split(/\s+/).filter(Boolean); // Split by whitespace and filter out empty strings
        setText(inputText);

        if (words.length <= 50) { // Check if word count is less than or equal to 100
            setWordCount(words.length); // Update word count
        } else {
            setWordCount(50 - words.length); // Update word count
        }

    }

    const handleLocationSelect = () => {
        setModalVisible(!modalVisible);
    }


  return (
    <Screen>
        <View style={styles.main}>
            <View style={styles.topSection}>
                    <View style={styles.profileImage}>
                            <Avatar.Image size={55} source={{
                                uri: "https://picsum.photos/200/300"
                            }} />
                    </View>
                    <View style={styles.feedButtons}>
                        <View style={styles.buttonBox}>
                            <IconButton
                                icon="camera"
                                size={25}
                                onPress={cameraClicked}
                            />
                            <IconButton
                                icon="map-marker"
                                size={25}
                                onPress={handleLocationSelect}
                            />
                        </View>
                        <View style={styles.postBox}>
                            <IconButton
                                    icon="rocket-launch"
                                    size={33}
                                    onPress={() => console.log('Pressed')}
                                />
                        </View>
                    </View>
            </View>
            <View style={styles.bottomSection}>
                <TextInput
                    style={[styles.textArea, {
                        height: Math.max(35, height),
                        maxHeight: 200
                    }]} 

                    onChangeText={handleTextChange}
                    value={text}
                    multiline={true} 
                    onContentSizeChange={(event) => {
                        setHeight(event.nativeEvent.contentSize.height + 10);
                    }}
                    placeholder="Type here..."
                />
                <View style={styles.wordCount}>
                    <Text variant="bodySmall">{wordCount}/50</Text>
                </View>
                <AppForm
                    initialValues={{
                        images: []
                    }}
                >
                    {cameraVisible && <FormMultipleImagePicker name={"images"} style={{  }}/>}
                    
                </AppForm>
                
                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => setModalVisible(!modalVisible)}>

                    <Screen style={{ flex: 1, backgroundColor: "transparent" }}> 
                            <View style={styles.container}>
                                <View style={styles.modalContent}>
                                    <Pressable
                                        style={[styles.button, styles.buttonClose]}
                                        onPress={() => setModalVisible(!modalVisible)}>
                                        <Text style={styles.textStyle}>Close</Text>
                                    </Pressable>
                                    <View style={styles.locationInput}>
                                     <AppTextInput icon="map-search"/>
                                    </View>
                                </View>
                            </View>
                    </Screen>
                </Modal>

            </View>
        </View>
    </Screen>   
  );
}
const screenHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
    main:{
        flex: 1,
        flexDirection: "column",
    },
    topSection:{
        height: "8%",
        flexDirection: "row",
    },
    bottomSection:{
        height: "85%",
        padding: 10,
    },
    profileImage:{
        width: "30%",
        justifyContent: "center",
        alignItems: "center",
    },    
    feedButtons:{
        width: "70%",
        flexDirection: "row",
        justifyContent: 'space-between', 
        alignItems: "center",
        paddingLeft: "5%",
    },
    buttonBox: {
        flexDirection: 'row',
        flex: 1, 
    },
    postBox: {
        flexDirection: "row",
        justifyContent: 'flex-end',
        flex: 1, 
    },
    textArea: {
        height: 180, 

        padding: 10,
        textAlignVertical: 'top'
    },
    wordCount: {
        flexDirection: "row",
        justifyContent: "flex-end",
        paddingRight: 10,
    },



    container: {
        // flex: 1,
        height: "80%",
        marginTop: 'auto',
        justifyContent: 'top',
        radius: 30,
        alignItems: 'center',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        overflow: 'hidden',
    },
    modalContent: {
        height:"100%",
        backgroundColor: colours.background,
        width: "100%",
        alignItems: 'center',
        padding: 20,

    },
    locationInput: {
        width: "100%",
        marginTop: 20,
    }


})

export default textScreen;
