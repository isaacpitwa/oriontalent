import React, { useEffect } from "react";
import { View, StyleSheet } from 'react-native'
import AppText from "../AppText";
import { Avatar } from 'react-native-paper';
import useApi from '../../hooks/useApi';
import commentsApi from '../../api/comments';

function CommentItem({comment_text, authorId, ...otherProps}) {
    
    const { data, error, loading, request : getAuthorImage } = useApi(() => commentsApi.getAuthorImage(authorId));

    useEffect(() => {
        getAuthorImage(authorId);
    }, []);

    return(
        <>
            <View style={styles.container}>
<<<<<<< HEAD
                <View style={styles.author_image}>
                    <Avatar.Image size={40} source={data ? {uri: data.profileImage} : require("../../assets/icon.png")} />
=======
                <View style={styles.author_image} >
                    <Avatar.Image testID="avatar-image" size={40} source={data.profileImage ? {uri: data.profileImage} : require("../../assets/icon.png")}   />
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
                </View>
                <View style={styles.comment}>
                    <AppText>{comment_text}</AppText>
                </View>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    author_image: {
        padding: 5,
        margin: 5,
    },
    container: {
        flex: 1,
        flexGrow: 1,
        margin: 10,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
    }
});

export default CommentItem;