import React, {memo} from 'react';
import { View} from 'react-native';
import VideoCarousel from '../carousel/VideoCarousel';
import CouraselVideo from '../carousel/CarouselVideo';

/**
 * Renders a component for displaying videos in a feed.
 *
 * @param {Object} props - The component props.
 * @param {Array<string>} props.feedVideos - The array of video URIs to be displayed.
 * @param {boolean} props.isViewable - Indicates whether the videos are currently viewable.
 * @returns {JSX.Element} The rendered component.
 */
const MediaVideoRender = ({ feedVideos, isViewable }) => {
    return (
        <View>
            {feedVideos.length == 1 && (<CouraselVideo uri={feedVideos[0]} isViewable={isViewable} /> )}
            {feedVideos.length > 1 && (<VideoCarousel videos={feedVideos} isViewable={isViewable}  /> )}
        </View>
    );
};


export default memo(MediaVideoRender,(prevProps,nexProps)=>prevProps.isViewable===nexProps.isViewable);
