import React, { useState, useCallback, useEffect } from 'react';
import { View, StyleSheet, TextInput, Modal, FlatList, Pressable, TouchableOpacity  } from 'react-native';
import { Avatar, IconButton, Text, Chip } from 'react-native-paper';
import AppForm from '../components/forms/AppForm';
import FormMultipleImagePicker from '../components/forms/FormMultipleImagePicker';
import AppTextInput from '../components/AppTextInput';
import colours from '../config/colours';
import Screen from '../components/Screen';
import me from '../api/me'

import LocationItem from '../components/feed/LocationItem';
import SubmitButtonIcon from '../components/forms/SubmitButtonIcon';
import AppChip from '../components/AppChip';

function CreatePost() {
    const [modalVisible, setModalVisible] = useState(false);
    const [text, setText] = useState('');
    const [wordCount, setWordCount] = useState(0); 
    const [selectedId, setSelectedId] = useState();
    const [user, setUser] = useState();
    const [loading, setLoading] = useState(false);

    const [cameraVisible, setCameraVisible] = useState(false);
    const [height, setHeight] = useState(0); // dynamic height initialized to 0

    const fetchProfile = useCallback(async () => {
        const { data } = await me.getuser();
        console.log(data);
        setUser(data);
    }, []);

    const cameraClicked = () => {
        setCameraVisible(!cameraVisible);
    }

    useEffect(() => {
        setLoading(true);
        fetchProfile().catch((error) => console.log(error));
        setLoading(false);
        console.log(user);
    }, [fetchProfile]);

    const renderItem = ({item}) => {
        const backgroundColor = item.id === selectedId ?  colours.backgroundShade :  colours.background;
        const color = 'black';
    
        return (
          <LocationItem
            item={item}
            onPress={() => {
                setSelectedId(item.id)
                setModalVisible(!modalVisible)
            }}
            backgroundColor={backgroundColor}
            textColor={color}
          />
        );
      };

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

    const DATA = [
        {
          id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
          title: 'First Item',
        },
        {
          id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
          title: 'Second Item',
        },
        {
          id: '58694a0f-3da1-471f-bd96-145571e29d72',
          title: 'Third Item',
        },
      ];

    const handleSubmit = (values) => {
        console.log(values);
    }

    const findLocation = (value) => {
        console.log(value);
    }

  return (
    <Screen>
        <AppForm
            initialValues={{
                images: []
            }}
            onSubmit={handleSubmit} 
        >
        <View style={styles.main}>
            <View style={styles.topSection}>
                    <View style={styles.profileImage}>
                        {!loading && user && 
                            <Avatar.Image size={55} source={{
                                uri: user.profileImage
                            }} />
                        }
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
                            <SubmitButtonIcon
                                icon="rocket-launch"
                                size={33}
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

                {cameraVisible && <FormMultipleImagePicker name={"images"} style={{  }}/>}
                <View style={styles.locationSection}>
                <AppChip 
                        icon="map-marker"
                        title={"Example Chip"}
                        closable={true}
                        onPressClose={() => console.log("Pressed")}
                    />
                </View>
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
                                        <AppTextInput onChangeText={findLocation} icon="map-search" textInputStyle={{ fontSize: 15}} />
                                        <FlatList
                                            data={DATA}
                                            refreshing={true}
                                            renderItem={renderItem}
                                            keyExtractor={item => item.id}
                                            extraData={selectedId}
                                        />
                                    </View>
                                </View>
                            </View>
                    </Screen>
                </Modal>

            </View>
        </View>
        </AppForm>
    </Screen>   
  );
}

const styles = StyleSheet.create({
    main:{
        flex: 1,
        flexDirection: "column",
    },
    chipStyle: {
        // height: 25,
        borderRadius: 50,
        padding: 0,
        margin: 0,
        fontSize: 5,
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
    locationSection:{
        paddingTop: 20,
        flexDirection: "row",
        justifyContent: "flex-start",
        paddingRight: 10,
    } ,
    container: {
        height: "80%",
        marginTop: 'auto',
        justifyContent: 'flex-start',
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
        padding: 10,

    },
    locationInput: {
        width: "100%",
        marginTop: 10,
    }


})

export default CreatePost;
