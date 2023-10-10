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

    const { data, error, loading, getComments } = useApi(() => commentsApi.getComments(selectedPostId));

    console.log(data);

    const inputRef = useRef();

    const handleFocus = () => {
        setIsFocused(true);
    };

    useEffect(() => {

        const getdata = async () => {
            try {
                const response = await commentsApi.getComments(selectedPostId);
                console.log(response.data);
            } catch (error) {
                console.log(error);
            }
        }

        getdata();

    }, []);

    const handleBlur = () => {
        setIsFocused(false);
    };

    const handleSubmit = async (values, { resetForm }) => {
        console.log(values);
        onCommentSubmit();
        resetForm();
        // setIsFocused(false); // Added this line to set isFocused to false when the form is submitted
        inputRef.current.blur();
        try {
            const response = await commentsApi.postComment(selectedPostId, values.comment, user._id);
            console.log(response.data);

        } catch (error) {
            console.log(error);
        }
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
        width: '100%',
        padding: 10,
    },
});

export default CreateComment;
