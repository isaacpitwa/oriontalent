import React, { useEffect } from "react";
import { View, StyleSheet, Dimensions, Pressable, TouchableHighlight, TouchableOpacity } from 'react-native'
import AppText from "../AppText";
import { Avatar } from 'react-native-paper';
import commentsApi from '../../api/comments';
import { useQuery } from "@tanstack/react-query";
import { navigationRef } from "../../navigation/rootnavigation";
import routes from "../../navigation/routes";
import me from "../../api/me";
import colours from "../../config/colours";
import TruncatedText from "../TruncatedText";

const { width } = Dimensions.get('screen');
function CommentItem({ comment_text, authorId, onRequestClose }) {
    const { isLoading, isError, data, error, refetch } = useQuery({
        queryKey: [`User-Profile-${authorId}`],
        queryFn: async () => {
            const response = await me.getProfile(authorId);
            return response.data;
        }
    })
    const handleAuthorClick = () => {
        if (onRequestClose) {
            onRequestClose();
        }
        navigationRef.current.navigate(routes.PROFILEVISIT, { data });
    }
    return (
        <>
            <View style={styles.container}>
                <TouchableOpacity style={styles.author_image}
                    underlayColor={colours.purpleShade}
                    onPress={handleAuthorClick}>
                    <Avatar.Image testID="avatar-image" size={40} source={data?.profileImage ? { uri: data?.profileImage } : require("../../assets/appIcon.png")} />
                </TouchableOpacity>
                <View style={styles.comment}>
                    {!isLoading && data &&<AppText style={{ fontSize: 16, fontWeight: '700' }}>{data.fullname ?? 'Removed User'}</AppText>}
                    {isLoading && <View style={{width:50, height:10, backgroundColor:'#E1E9EE'}}></View>}
                    <TruncatedText style={{ fontSize: 15 }} text={comment_text} expandable={true}/> 
                </View>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    author_image: {
        padding: 5,
        margin: 5,
        borderRadius:50,
        marginTop:0,paddingTop:0,
    },
    container: {
        flex: 1,
        margin: 10,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'flex-start',
        width,
    },
    comment: {
        width: width - 90,
    }
});

export default CommentItem;