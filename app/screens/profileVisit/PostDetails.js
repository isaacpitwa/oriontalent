import React, { useState } from 'react';
import { View, ScrollView, Dimensions, KeyboardAvoidingView, Keyboard } from 'react-native';
import Feed from '../../components/feed/Feed';
import CommentsListView from '../../components/feed/details/CommentsListView';
import { IconButton, TextInput } from 'react-native-paper';
import colours from '../../config/colours';
import Ionicons from '@expo/vector-icons/Ionicons';
const { width, height } = Dimensions.get('screen')
function PostDetails({ route }) {
    const { post, author } = route.params.data;
    const [commentText,setCommentText] = useState('');

    const handleSubmitComment = ()=>{
        Keyboard.dismiss();

    }
    return (
        <View
            style={{flex:1}}>
            <ScrollView testID="Post-details-screen" style={{height}}>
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
                />
                <CommentsListView
                    comments={post.comments}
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
                }}>
                    <TextInput
                        placeholder="Post your reply"
                        theme={{ colors: { primary: 'transparent' } }}
                        placeholderTextColor='#A4A4A4'
                        selectionColor={colours.primaryColour}
                        cursorColor={colours.primaryColour}
                        underlineColor={colours.backgroundShade}
                        contentStyle={{
                            padding: 0,
                            justifyContent:'center',
                            alignItems:'center',
                        }}
                        style={{
                            width: width * 0.85,
                            height:30,
                            borderRadius: 30,
                            borderTopRightRadius: 30,
                            borderTopLeftRadius: 30,
                            borderWidth: 0,
                            border: 0,
                            fontSize: 14,
                            backgroundColor: colours.backgroundShade,
                            paddingTop:8,
                        }}
                        spellCheck={true}
                        multiline={true}
                        returnKeyLabel=''
                        onChangeText={(text) => setCommentText(text)}
                    />
                    <IconButton
                        icon={() => <Ionicons name="send" size={18} color="black" style={{ marginLeft: 2 }} />}
                        size={21}
                        containerColor={colours.primaryColour}
                        iconColor='white'
                        onPress={handleSubmitComment}
                        disabled={commentText.length === 0}
                        mode='contained'
                    />
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

export default PostDetails;