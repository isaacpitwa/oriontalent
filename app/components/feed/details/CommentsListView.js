import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Dimensions, ActivityIndicator, RefreshControl } from 'react-native';
import ListItemSeparator from '../../ListItemSeparator';
import commentsApi from '../../../api/comments';
import CommentItem from '../../comments/Comment';
import colours from '../../../config/colours';
import { useQuery } from '@tanstack/react-query';
import AppText from '../../AppText';

const { height } = Dimensions.get('screen');
const CommentsListView = ({ selectedPostId }) => {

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
        <View>
            {!isLoading && !isError &&
                <FlatList
                    data={data}
                    onRefresh={handleOnResfresh}
                    refreshing={refresh}
                    scrollEnabled={true}
                    ItemSeparatorComponent={ListItemSeparator}
                    keyExtractor={(comment) => comment._id.toString()}
                    renderItem={({ item }) => <CommentItem comment_text={item.comment_text} authorId={item.author_id}
                        style={styles.container}
                        ListEmptyComponent={() => <AppText>No comments yet</AppText>}
                        refreshControl={
                            <RefreshControl refreshing={refresh} onRefresh={handleOnResfresh} />
                        }
                    />

                    }
                />}
            {isLoading && <ActivityIndicator animating={true} color={colours.primary} />}
            {isError && <AppText style={{ fontSize: 16 }}>Failed to load comments</AppText>}
        </View>

    );
};

const styles = StyleSheet.create({
    container: {
        height,
        width: "100%",
        alignItems: 'center',
        justifyContent: 'center'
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


export default CommentsListView;