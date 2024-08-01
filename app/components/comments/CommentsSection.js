import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Modal, FlatList, Pressable, Text  } from 'react-native';
import Screen from '../Screen';
import AppTextInput from '../AppTextInput';
import colours from '../../config/colours';
import CreateComment from './CreateComment';
import ListItemSeparator from '../ListItemSeparator';
import commentsApi from '../../api/comments';
import useApi from '../../hooks/useApi';
import Comment from './Comment';
import { get } from 'react-native/Libraries/Utilities/PixelRatio';
import AppText from '../AppText';

function CommentsSectionModal({onRequestClose, visible, modalClose, selectedPostId}) {

    const [refresh, setRefresh] = useState(false);
    const { data, error, loading, request : getComments } = useApi(() => commentsApi.getComments(selectedPostId));

    useEffect(() => {
        getComments(selectedPostId);
    }, []);


    //Callback function to refresh the comments section after a comment is submitted
    const handleCommentSubmitDone = async () => {
        setRefresh(true);
        getComments(selectedPostId).then(() => setRefresh(false));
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
                            <View style={styles.comments}>
                                <FlatList 
                                    data={data}
                                    onRefresh={handleCommentSubmitDone}
                                    refreshing={refresh}
                                    scrollEnabled={true}
                                    ItemSeparatorComponent={ListItemSeparator}
                                    keyExtractor={(comment) => comment._id.toString()}
                                    renderItem={({item}) => <Comment comment_text={item.comment_text} authorId={item.author_id} 
                                    ListEmptyComponent = {()=><AppText>No comments yet</AppText>}
                                    /> }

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
    commentInput: {
        width: "100%",
        marginTop: 10,
    },
    comments :{
        flex: 1,
        width: "100%",
    }
})

export default CommentsSectionModal;