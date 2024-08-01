import React,{useState} from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Button } from 'react-native-paper';
import colours from '../../config/colours';
import follows from '../../util/follows';
import followApi from '../../api/follows';
import useAuth from '../../auth/useAuth';

const FollowButon = ({profile,isRound=true}) => {
    const { user } = useAuth(); //Follower
    const followStatus = useGetfollows(user._id, profile._id);
    const { isFollowing } = followStatus;
    const [isFollowed, setIsFollowed] = useState(isFollowing);

    const handlePress = async () => {

        if (isFollowed) {
            // Unfollow
            await followApi.followAction(user._id, data._id, followLabel.UNFOLLOW);
            setIsFollowed(false);
        } else {
            // Follow
            await followApi.followAction(user._id, data._id, followLabel.FOLLOW);
            setIsFollowed(true);
        }
    }

    return (
        <Button
            buttonColor={ isFollowed?colours.danger:colours.primaryColour}
            icon={() =><Ionicons name={isFollowed ? 'person-remove-outline':"person-add-outline"} size={18} color="white" />}
            contentStyle={{
                paddingVertical: 0,
                paddingHorizontal: 4,
            }}
            textColor="white"
            style={{
                borderRadius: isRound ? 30 :4
            }}
            labelStyle={{
                fontFamily: Platform.OS === "android" ? "Roboto" : "Avenir",
            }}
            onPress={handlePress}
        >{
                isFollowed ? follows.UNFOLLOW : follows.FOLLOW
            }</Button>
    );
};

export default FollowButon;