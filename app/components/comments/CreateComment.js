import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import AppForm from '../forms/AppForm';
import AppFormField from '../forms/AppFormField';
import SubmitButton from '../forms/SubmitButton';
import { Avatar } from 'react-native-paper';
import useAuth from '../../auth/useAuth';

import useApi from '../../hooks/useApi';
import commentsApi from '../../api/comments';

function CreateComment({ onCommentSubmit , selectedPostId}) {
    const { user } = useAuth();
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = () => {
        setIsFocused(true);
    };

    const handleBlur = () => {
        setIsFocused(false);
    };

    const handleSubmit = async (values, { resetForm }) => {
        resetForm();
        // setIsFocused(false); // Added this line to set isFocused to false when the form is submitted
        // inputRef.current.blur();
        try {
            await commentsApi.postComment(selectedPostId, values.comment, user._id);
        } catch (error) {
            console.log(error);
        }
        onCommentSubmit();

    };

    return (
        <View>
            <AppForm
                initialValues={{
                    comment: '',
                }}
                onSubmit={handleSubmit}>
                <View style={styles.mainSection}>
                    {!isFocused && (
                        <View style={styles.avatar}>
                            <Avatar.Image
                                size={40}
                                source={{
                                    uri: user.profileImage,
                                }}
                            />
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
                        textInputStyle={{width: '80%'}}
                    />
                </View>
                <View>
                    <SubmitButton title="Post!" />
                </View>
            </AppForm>
        </View>
    );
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
