import React, { useState } from 'react';
import { View, StyleSheet, Modal, FlatList, Pressable, Text  } from 'react-native';
import Screen from '../Screen';
import AppTextInput from '../AppTextInput';
import colours from '../../config/colours';
import CreateComment from './CreateComment';

function CommentsSectionModal({onRequestClose, visible, modalClose, selectedPostId}) {

    const handleCommentSubmitDone = () => {
        console.log("comment posted");
    }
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
                            <View style={styles.commentInput}>
                                <CreateComment onCommentSubmit={handleCommentSubmitDone} selectedPostId={selectedPostId}/>
                            </View>
                            <View>
                                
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
    commentInput: {
        width: "100%",
        marginTop: 10,
    }
})

export default CommentsSectionModal;