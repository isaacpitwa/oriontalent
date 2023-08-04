import React, { useState } from 'react';

import { View, StyleSheet, Modal, FlatList, Pressable, Text  } from 'react-native';
import Screen from '../Screen';
import AppTextInput from '../AppTextInput';
import colours from '../../config/colours';

import LocationItem from './LocationItem';

function LocationPickModal({onRequestClose, visible, modalClose, seletedLocation}) {

    const [selectedId, setSelectedId] = useState();


    const DATA = [
        {
          id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
          title: 'Melbourne',
        },
        {
          id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
          title: 'Sydney',
        },
        {
          id: '58694a0f-3da1-471f-bd96-145571e29d72',
          title: 'Brisbane',
        },
    ];


    const findLocation = (value) => {
        console.log(value);
    }

    const renderItem = ({item}) => {
        const backgroundColor = item.id === selectedId ?  colours.backgroundShade :  colours.background;
        const color = 'black';
    
        return (
          <LocationItem
            item={item}
            onPress={() => {
                seletedLocation(item.title)
                setSelectedId(item.id)
                modalClose()
            }}
            backgroundColor={backgroundColor}
            textColor={color}
          />
        );
      };

    return(
        <>
            <Modal 
                animationType="slide"
                transparent={true}
                visible={visible}
                onRequestClose={onRequestClose}
            >
                <Screen style={{ flex: 1, backgroundColor: "transparent" }}> 
                    <View style={styles.container}>
                        <View style={styles.modalContent}>
                            <Pressable
                                style={[styles.button, styles.buttonClose]}
                                onPress={modalClose}>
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
        </>
    )
}


const styles = StyleSheet.create({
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

export default LocationPickModal;