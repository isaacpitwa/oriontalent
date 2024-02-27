import React, {memo} from 'react';
import { View} from 'react-native';
import VideoCarousel from '../carousel/VideoCourasel';
import CouraselVideo from '../carousel/CouraselVideo';

const MediaVideoRender = ({ feedVideos, isViewable }) => {
    return (
        <View>
            {feedVideos.length == 1 && (<CouraselVideo uri={feedVideos[0]} isViewable={isViewable} /> )}
            {feedVideos.length > 1 && (<VideoCarousel videos={feedVideos} isViewable={isViewable}  /> )}
        </View>
    );
};


export default memo(MediaVideoRender,(prevProps,nexProps)=>prevProps.isViewable===nexProps.isViewable);
