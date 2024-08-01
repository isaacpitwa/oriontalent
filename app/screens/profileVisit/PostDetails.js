import React, { useState } from 'react';
import { View, ScrollView, Dimensions, KeyboardAvoidingView, Keyboard, ActivityIndicator } from 'react-native';
import Feed from '../../components/feed/Feed';
import CommentsListView from '../../components/feed/details/CommentsListView';
import { IconButton, TextInput } from 'react-native-paper';
import colours from '../../config/colours';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import useAuth from '../../auth/useAuth';
import commentsApi from '../../api/comments';
import UserAvatar from '../../components/user/UserAvatar';

const { width, height } = Dimensions.get('screen')
function PostDetails({ route }) {
    const { post, author } = route.params.data;
    const { user } = useAuth();
    const [commentText, setCommentText] = useState('');
    const queryClient = useQueryClient('');
    const { isError, isPending, isSuccess, mutate } = useMutation({
        mutationFn: () => {
            return commentsApi.postComment(post._id, commentText, user._id);
        },
        onSuccess: () => {
            // Refresh all Instances of Post comments to reflect the new comment
            queryClient.invalidateQueries(`Comments-${post._id}`);
            setCommentText('');
        }
    }
    )

    const handleSubmitComment = () => {
        Keyboard.dismiss();
        // TODO: Handle comment Validations
        mutate();
    }
    return (
        <View
            style={{ flex: 1 }}>
            <ScrollView testID="Post-details-screen" style={{ height}}>
                <Feed
                    title={post.content}
                    feed_id={post._id}
                    feedImages={post.image_urls}
                    feedVideos={post.video_urls}
                    numOfComments={12}
                    avatar={author.profileImage ? { uri: author.profileImage } : require("../../assets/icon.png")}
                    numOfLikes={23}
                    author={author}
                    isProfile={false}
                    location={post.location}
                    likes={post.likes}
                    comments={post.comments}
                    createdAt={post.createdAt}
                    raw={post}
                />
                <CommentsListView
                    selectedPostId={post._id}
                />
            </ScrollView>
            <KeyboardAvoidingView
                style={{ flex: 1, flexDirection: 'column', justifyContent: 'center', }}
                behavior="position" enabled keyboardVerticalOffset={90}>

                <View style={{
                    width,
                    position: 'absolute',
                    bottom: 0,
                    padding: 8,
                    backgroundColor: 'white',
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems:'center'
                }}>
                    <UserAvatar size={40} />
                    <TextInput
                        placeholder="Post your reply"
                        theme={{ colors: { primary: 'transparent' } }}
                        placeholderTextColor='#A4A4A4'
                        selectionColor={colours.primaryColour}
                        cursorColor={colours.primaryColour}
                        underlineColor={colours.backgroundShade}
                        contentStyle={{
                            padding: 0,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                        style={{
                            width: width-110,
                            height: 40,
                            borderRadius: 30,
                            borderTopRightRadius: 30,
                            borderTopLeftRadius: 30,
                            borderWidth: 0,
                            border: 0,
                            fontSize: 14,
                            backgroundColor: colours.backgroundShade,
                            marginLeft:8,
                        }}
                        spellCheck={true}
                        multiline={true}
                        returnKeyLabel=''
                        value={commentText}
                        onChangeText={(text) => setCommentText(text)}
                    />
                    {!isPending && <IconButton
                        icon={() => <Ionicons name="send" size={18} color="black" style={{ marginLeft: 2 }} />}
                        size={21}
                        containerColor={colours.primaryColour}
                        iconColor='white'
                        onPress={handleSubmitComment}
                        disabled={commentText.trim().length === 0}
                        mode='contained'
                    />}
                    {
                        isPending && <ActivityIndicator
                            animating={true}
                            color={colours.primaryColour}
                        />
                    }
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

export default PostDetails;