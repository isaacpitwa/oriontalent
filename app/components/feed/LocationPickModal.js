import React, { useState, useEffect, useCallback } from 'react';

import { View, StyleSheet, Modal, FlatList, Pressable, Text  } from 'react-native';
import Screen from '../Screen';
import AppTextInput from '../AppTextInput';
import colours from '../../config/colours';
import geoLocationApi from '../../api/geoLocation'
import LocationItem from './LocationItem';
import useLocation from '../../hooks/useLocation';
import _ from 'lodash';

function LocationPickModal({onRequestClose, visible, modalClose, selectedLocationCallback}) {

    const location = useLocation(); 
    const [selectedId, setSelectedId] = useState();
    const [geoLocationData, setGeoLocationData] = useState([]);


    useEffect(() => {
        const fetchGeoLocationData = async () => {
            if (location) {
                console.log("selecting location: ", location);
                try{
                    let res = await geoLocationApi.getGeoLocations(location.latitude, location.longitude)
                    setGeoLocationData(res.data);
                } catch (error) {
                    console.log(error);
                }
            }
        }
        fetchGeoLocationData();
        
    }, [location]);


    const debouncedSearch = useCallback(_.debounce(async (query) => {
        if (query.length >= 3) {
            try {
                const response = await geoLocationApi.searchLocations(query); // Adjust this line based on your API
                console.log(response.data);
                setGeoLocationData(response.data);
            } catch (error) {
                console.error(error);
            }
        }
    }, 500), []);

    const findLocation = (value) => {
        debouncedSearch(value);
    }

    const renderItem = ({item}) => {
        const backgroundColor = item.id === selectedId ?  colours.backgroundShade :  colours.background;
        const color = 'black';
        return (
          <LocationItem
            item={item}
            onPress={() => {
                selectedLocationCallback(item.name)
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
                                {geoLocationData && 
                                    <FlatList
                                        data={geoLocationData}
                                        refreshing={true}
                                        renderItem={renderItem}
                                        keyExtractor={item => item.geonameid}
                                        extraData={selectedId}
                                    />
                                }
                                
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