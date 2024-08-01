import React, { useEffect } from "react";
import { View, StyleSheet } from 'react-native'
import AppText from "../AppText";
import { Avatar } from 'react-native-paper';
import commentsApi from '../../api/comments';
import { useQuery } from "@tanstack/react-query";

function CommentItem({ comment_text, authorId, ...otherProps }) {
    const { isLoading, isError, data, error, refetch } = useQuery({
        queryKey: [`AuthorImage-${authorId}`],
        queryFn: async () => {
            const response = await commentsApi.getAuthorImage(authorId);
            console.log("Author Image", response.data)
            return response.data;
        }
    })

    return (
        <>
           { !isLoading && data && <View style={styles.container}>
                <View style={styles.author_image} >
                    <Avatar.Image testID="avatar-image" size={40} source={data.profileImage ? { uri: data.profileImage } : require("../../assets/appIcon.png")} />
                </View>
                <View style={styles.comment}>
                    <AppText style={{fontSize:16}}>{comment_text}</AppText>
                </View>
            </View>}
        </>
    )
}

const styles = StyleSheet.create({
    author_image: {
        padding: 5,
        margin: 5,
    },
    container: {
        flexGrow: 1,
        margin: 10,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
    },
    comment: {
        flex: 1,
        marginRight:2,
    }
});

export default CommentItem;