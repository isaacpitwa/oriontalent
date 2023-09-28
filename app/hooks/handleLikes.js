import { useEffect, useState } from 'react';
import likesApi from "../api/likes";


export default useGetLikes = (author_id, feed_id, user_id) => {
    const [like, setLike] = useState({});
    
    const getLike = async () => {
        try {
            const response = await likesApi.getLikes(author_id, feed_id, user_id);
            setLike(response.data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getLike();
    }, []);

    return like;
}

