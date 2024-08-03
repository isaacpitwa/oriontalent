import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Dimensions, ActivityIndicator, RefreshControl } from 'react-native';
import ListItemSeparator from '../../ListItemSeparator';
import commentsApi from '../../../api/comments';
import CommentItem from '../../comments/Comment';
import colours from '../../../config/colours';
import { useQuery } from '@tanstack/react-query';
import AppText from '../../AppText';

const { height } = Dimensions.get('screen');
const CommentsListView = ({ selectedPostId ,onRequestClose=()=>{}}) => {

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
                    style={styles.container}
                    renderItem={({ item }) => <CommentItem comment_text={item.comment_text} authorId={item.author_id} onRequestClose={onRequestClose}/>}
                    ListEmptyComponent={() => <AppText style={{textAlign:'center', fontSize:16,marginVertical:21}}>No comments yet</AppText>}
                        refreshControl={
                            <RefreshControl refreshing={refresh} onRefresh={handleOnResfresh} />
                        }
                />}
            {isLoading && <ActivityIndicator animating={true} color={colours.primary} />}
            {isError && <AppText style={{ fontSize: 16 }}>Failed to load comments</AppText>}
        </View>

    );
};

const styles = StyleSheet.create({
    container: {
        paddingBottom:80 //To cater for size of InputContainer at the bottom of screen.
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