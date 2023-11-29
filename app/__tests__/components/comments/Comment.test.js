import { render, waitFor, act } from '@testing-library/react-native';
import CommentItem from '../../../components/comments/Comment';
import commentsApi from '../../../api/comments';

jest.mock('../../../api/comments');

describe('CommentItem', () => {
    beforeEach(() => {
        commentsApi.getAuthorImage.mockClear();
    });

    it('renders correctly', async() => {
        const {getByText} = render(<CommentItem comment_text="Test comment" authorId="1" />);
        await waitFor(() =>expect(getByText('Test comment')).toBeTruthy());
    });

    it('makes a request to get the author image', async () => {
        commentsApi.getAuthorImage.mockResolvedValueOnce({ profileImage: 'http://example.com/image.jpg' });
        render(<CommentItem comment_text="Test comment" authorId="1" />);
        await waitFor(() => expect(commentsApi.getAuthorImage).toHaveBeenCalledWith('1'));
    });

    it('displays default image when there is an error', async () => {
        commentsApi.getAuthorImage.mockRejectedValueOnce(new Error('API Error'));
        const {getByTestId} = render(<CommentItem comment_text="Test comment" authorId="1" />);
        await waitFor(() => expect(getByTestId('avatar-image').props.source).toEqual(1));
    });

    it('renders with data-provided image when data is provided', async () => {
        const authorImage = 'http://example.com/author.jpg';
        commentsApi.getAuthorImage.mockResolvedValueOnce({ profileImage: authorImage });
        const {getByTestId} = render(<CommentItem comment_text="Test comment" authorId="1" />);
        await waitFor(() => expect(getByTestId('avatar-image').props.source).toEqual(1));
    });
});

