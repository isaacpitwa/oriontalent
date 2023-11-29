import React from 'react';
import { View, ScrollView } from 'react-native';
import Screen from '../../components/Screen';
import Feed from '../../components/feed/Feed';

function PostDetails({route }) {
    const { post, author } = route.params.data;
    return (
        <Screen testID="Post-details-screen">
            <ScrollView>
                <Feed
                    avatar={post.author.profileImage ? { uri: post.author.profileImage } : require("../../assets/icon.png")}
                    title={post.content}
                    feed_id={post._id}
                    feedImages={post.image_urls}
                    numOfComments={12}
                    numOfLikes={23}
                    author={author}
                    clickOnAuthor={() => clickAuthor(post.author)}
                    isProfile={true}
                />
            </ScrollView>
        </Screen>
    );
}

export default PostDetails;