import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Modal, FlatList, Pressable, Text, ActivityIndicator, RefreshControl } from 'react-native';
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
import { useQuery } from '@tanstack/react-query';
import CommentsListView from '../feed/details/CommentsListView';

function CommentsSectionModal({ onRequestClose, visible, modalClose, selectedPostId, author = {} }) {

    const [refresh, setRefresh] = useState(false);

    const { isLoading, isError, data, error, refetch } = useQuery({
        queryKey: [`Comments-${selectedPostId}`],
        queryFn: async () => {
            const response = await commentsApi.getComments(selectedPostId);
            return response.data;
        }
    })


    const handleOnResfresh = () => {
        setRefresh(true);
        refetch().finally(() => { setRefresh(false); })
    }

    return (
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
                                <CreateComment onCommentSubmit={handleOnResfresh} selectedPostId={selectedPostId} />
                            </View>
                            <View style={styles.comments}>
                                <CommentsListView 
                                    selectedPostId={selectedPostId}
                                    onRequestClose={onRequestClose}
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
        height: "100%",
        backgroundColor: colours.background,
        width: "100%",
        alignItems: 'center',
        padding: 10,

    },
    commentInput: {
        width: "100%",
        marginTop: 10,
    },
    comments: {
        flex: 1,
        width: "100%",
    }
})

export default CommentsSectionModal;