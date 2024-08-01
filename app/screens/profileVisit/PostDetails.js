import React from 'react';
import { View, ScrollView } from 'react-native';
import Screen from '../../components/Screen';
import Feed from '../../components/feed/Feed';

function PostDetails({ route }) {
    const { post, author } = route.params.data;
    return (
        <ScrollView testID="Post-details-screen">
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
        </ScrollView>
    );
}

export default PostDetails;