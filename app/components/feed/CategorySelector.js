import React, { useState } from 'react';

import { View, StyleSheet, FlatList, Pressable, Text  } from 'react-native';
import Screen from '../Screen';
import AppTextInput from '../AppTextInput';
import colours from '../../config/colours';
import AppModal from '../AppModal';
import AppText from '../AppText';

import Button from '../PaperComponents/Button';

function CategorySelectorModal({onRequestClose, visible, modalClose, categories, title, getSeletedCategories}) {

    const [selectedTypes, setSelect] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);

    const handleSubCategoriesPress = (category) => {
        if (selectedCategories.includes(category)) {
          // Category already selected, remove it
          setSelectedCategories((prevSelected) =>
            prevSelected.filter((item) => item !== category)
          );
        } else {
          // Category not selected, add it
          setSelectedCategories((prevSelected) => [...prevSelected, category]);
        }
      };

    const handleModalClose = () => {
        modalClose();
        getSeletedCategories(selectedCategories);
        setSelectedCategories([]);
    }

    return(
        <>
            <AppModal
                animationType="slide"
                transparent={true}
                visibility={visible}
                handleClose={onRequestClose}
            >
                <Screen style={{ flex: 1, backgroundColor: "transparent" }}> 
                    <View  style={styles.container}>
                        <View style={styles.modalHeader}>
                            <AppText style={{fontSize: 15}}>{title}</AppText>
                        </View>
                        <View style={styles.modalContent}>
                            <FlatList
                                data={categories}
                                numColumns={3}
                                renderItem={({item}) => (
                                    <Button
                                        title={item}
                                        style={styles.button}
                                        onPress={() => handleSubCategoriesPress(item)}
                                        type={selectedCategories.includes(item) ? "contained" : "outlined"}
                                    />
                                )}
                            />
                        </View>
                        <View style={styles.modalFooter}>
                            <Button title="Close" onPress={handleModalClose} type='contained' />
                        </View>
                    </View>
                </Screen>
            </AppModal>
        </>
    )
}

const styles = StyleSheet.create({
    button : {
        margin: 10,
        fontSize: 10, 
        backgroundColor: colours.primary,
        color: colours.black,
    },
    container: {
        height: "auto",
        flexDirection: "column",
        justifyContent: "flex-end",
        alignItems: "center",
        margin: 10,
        borderRadius: 30,
        backgroundColor: colours.background,
        shadowOpacity: 0.25,
    },
    modalContent: {
        height:"auto",
        backgroundColor: colours.background,
        width: "100%",
        borderRadius: 30,
        alignItems: 'center',
        padding: 10,
    },
    modalHeader:{
        margin: 10,
    },
    modalFooter:{
        margin: 10,
        width: "70%",
    },
})

export default CategorySelectorModal;