import React from 'react';
import { View} from 'react-native';
import VideoCarousel from '../carousel/VideoCourasel';
import CouraselVideo from '../carousel/CouraselVideo';

const MediaVideoRender = ({ feedVideos }) => {
    return (
        <View>
            {feedVideos.length == 1 && (<CouraselVideo uri={feedVideos[0]} isSingle={true} /> )}
            {feedVideos.length > 1 && (<VideoCarousel videos={feedVideos} /> )}
        </View>
    );
};


export default MediaVideoRender;
