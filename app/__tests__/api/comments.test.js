import { postComment } from '../../api/comments';
 
describe('postComment', () => {
    it('should post a comment with the given feed_id, comment, and user_id', async () => {
        const feed_id = '123';
        const comment = 'This is a test comment';
        const user_id = '456';

        const result =  await postComment(feed_id, comment, user_id);

        expect(apiClient.post).toHaveBeenCalledWith('/api/comments', {
            author_id: user_id,
            feed_id: feed_id,
            comment: comment
        });
        expect(result).toEqual();
    });
});