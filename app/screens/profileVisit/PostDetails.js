import React from 'react';
import { View, ScrollView } from 'react-native';
import Screen from '../../components/Screen';
import Feed from '../../components/feed/Feed';

function PostDetails({ route }) {
    const { post, author } = route.params.data;
    return (
        <Screen testID="Post-details-screen">
            <ScrollView>
                <Feed
                    title={post.content}
                    feed_id={post._id}
                    feedImages={post.image_urls}
                    feedVideos={post.video_urls}
                    numOfComments={12}
                    numOfLikes={23}
                    author={author}
                    isProfile={true}
                    location={post.location}
                    likes={post.likes}
                    comments={post.comments}
                    createdAt={post.createdAt}
                />
            </ScrollView>
        </Screen>
    );
}

export default PostDetails;