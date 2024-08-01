import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import AppForm from '../forms/AppForm';
import AppFormField from '../forms/AppFormField';
import SubmitButton from '../forms/SubmitButton';
import { Avatar } from 'react-native-paper';
import useAuth from '../../auth/useAuth';

import useApi from '../../hooks/useApi';
import commentsApi from '../../api/comments';
import UserAvatar from '../user/UserAvatar';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useFormikContext } from 'formik';

function CreateComment({ onCommentSubmit , selectedPostId}) {
    const { user } = useAuth();
    const [isFocused, setIsFocused] = useState(false);
    const queryClient = useQueryClient();

    const { isError, isPending, isSuccess, mutate} = useMutation({
        mutationFn: (commentText) => {
            console.log("Selected Post ID: ", selectedPostId, "Comment: ", commentText, "User ID: ", user._id);
            return  commentsApi.postComment(selectedPostId, commentText.trim(), user._id);
        },
        onSuccess: () => {
            // Refresh all Instances of Post comments to reflect the new comment
            queryClient.invalidateQueries(`Comments-${selectedPostId}`);
            onCommentSubmit();
        }
    }    
    )

    const handleFocus = () => {
        setIsFocused(true);
    };

    const handleBlur = () => {
        setIsFocused(false);
    };

    const handleSubmit = async (values, { resetForm }) => {
        resetForm();
        mutate(values.comment);
    };

    return (
        <View>
            <AppForm
                initialValues={{
                    comment: '',
                }}
                onSubmit={handleSubmit} 
                >
                <View style={styles.mainSection}>
                    {!isFocused && (
                        <View style={styles.avatar}>
                            <UserAvatar size={40}/>
                        </View>
                    )}
                    <AppFormField
                        autoCapitalize="none"
                        autoCorrect={false}
                        icon="comment"
                        keyboardType="default"
                        placeholder="What do you think?"
                        name="comment"
                        width={isFocused ? '100%' : '80%'} // Adjusted width based on focus
                        textContentType="none"
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        multiline={true}
                        textInputStyle={{width: '80%', fontSize: 18}}
                        spellCheck={true}
                    />
                </View>
                <View>
                    <SubmitForm/>
                </View>
            </AppForm>
        </View>
    );
}
const SubmitForm = ()=>{
    const {values} = useFormikContext();
    return <SubmitButton title="Post" disabled={values.comment.length === 0} style={{width: '100%'}}/>
}

const styles = StyleSheet.create({
    avatar: {
        marginRight: 10,
    },
    mainSection: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
    },
});

export default CreateComment;
