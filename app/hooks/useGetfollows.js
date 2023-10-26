import { useEffect, useState } from 'react';
import  followsApi  from '../api/follows';

export default useGetfollows = (follower_id, following_id) => {
    const [followRestult, setFollowRestult] = useState({});

    const getFollows = async () => {
        try {
            const response = await followsApi.isFollowing(follower_id, following_id);
            setFollowRestult(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getFollows();
    }, []);

    return followRestult;
}
