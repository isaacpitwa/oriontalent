import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, FlatList, StyleSheet, Modal } from 'react-native';
import InterestsData from '../util/types.json';
// import AppButton from '../components/AppButton';
import AppModal from '../components/AppModal';
import { Button } from 'react-native-paper';

import PaperButton from '../components/PaperComponents/Button'

const InterestsPage = () => {
    const [interests, setInterests] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [subs, setSubs] = useState();
    const handlePressModal = (type) =>{
        const sub = InterestsData.filter(t => t.type == type)
        console.log(type)
        setSubs(sub[0].subTypes)
        if(sub[0].subTypes.length > 0){
            setModalVisible(true)
        }
    }

    useEffect(() => {
      setInterests(InterestsData);
    }, []);
  
    return (
      <View>
        <View >
            {/* <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                Alert.alert('Modal has been closed.');
                setModalVisible(!modalVisible);
                }}>
                <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    {subs && subs.map(t => (
                        <View>
                            <Text>{t}</Text>
                        </View>
                    ))}
                    <Pressable
                        style={[styles.button, styles.buttonClose]}
                        onPress={() => setModalVisible(!modalVisible)}>
                    <Text style={styles.textStyle}>Hide Modal</Text>
                    </Pressable>
                </View>
                </View>
            </Modal> */}
            {/* <AppModal
      <View style={{ flex: 1, padding: 20 }}>
        <View style={{justifyContent: 'center', alignItems: 'center',}}>

            <AppModal
                handleClose={() => setModalVisible(!modalVisible)}
                animation='slide'
                transparent={true}
                visibility={modalVisible}
            >
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    {subs && subs.map(t => (
                        <View>
                            <Text>{t}</Text>
                        </View>
                    ))}
                    <Pressable
                        style={[styles.button, styles.buttonClose]}
                        onPress={() => setModalVisible(!modalVisible)}>
                    <Text style={styles.textStyle}>Hide Modal</Text>
                    </Pressable>
                </View>
                </View>
            </AppModal> */}
        </View>
        <FlatList
          data={interests}
          numColumns={3}
          renderItem={({ item }) => (
            <View style={{ flex: 1, padding: 10 }}>
              {/* <AppButton title={item.type} onPress={() => handlePressModal(item.type)} style={styles.button}/> */}
              {/* <Button mode={"elevated"} compact={true} onPress={() => handlePressModal(item.type)}>
                <Button mode={"elevated"} compact={true} onPress={() => handlePressModal(item.type)}>
                {item.type}
              </Button> */}
              <PaperButton title={item.type} onPress={() => handlePressModal(item.type)}/>
            </View>
          )}
          keyExtractor={(item) => item.type}
        />
      </View>
    );
  };

  const styles = StyleSheet.create({
    button:{
        fontSize: 5
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        // alignItems: 'center',
        marginTop: 22,
      },
      modalView: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
      },button: {
        borderRadius: 20,
        padding: 10,
        elevation: 2,
      },
      buttonOpen: {
        backgroundColor: '#F194FF',
      },
      buttonClose: {
        backgroundColor: '#2196F3',
      },
      textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
      },
      modalText: {
        marginBottom: 15,
        textAlign: 'center',
      },
  })
  
  export default InterestsPage;