import postsApi from '../../api/comments';
import apiClient from "../../api/client";

jest.mock("../../api/client");

describe('postComment', () => {
    it('should post a comment with the given feed_id, comment, and user_id', async () => {
        const feed_id = '123';
        const comment = 'This is a test comment';
        const user_id = '456';

        const result =  await postsApi.postComment(feed_id, comment, user_id);
        expect(apiClient.post).toHaveBeenCalledWith('/api/comments', {
            author_id: user_id,
            feed_id: feed_id,
            comment: comment
        });
    });

    it('should fetch the author image with the given author_id', async () => {
        const author_id = '789';
        const expectedResponse = { image: 'https://example.com/author.jpg' };

        apiClient.get.mockResolvedValue(expectedResponse);

        const result = await postsApi.getAuthorImage(author_id);
        expect(apiClient.get).toHaveBeenCalledWith('/api/comments/get_author_info', {
            author_id: author_id
        });
        expect(result).toEqual(expectedResponse);
    });

    it('should fetch comments with the given post_id', async () => {
        const post_id = '123';
        const expectedResponse = { comments: ['comment1', 'comment2'] };

        apiClient.get.mockResolvedValue(expectedResponse);

        const result = await postsApi.getComments(post_id);
        expect(apiClient.get).toHaveBeenCalledWith('/api/comments', {
            post_id: post_id
        });
        expect(result).toEqual(expectedResponse);
    });
   
});
