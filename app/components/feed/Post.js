import { useState } from 'react';
import { View, StyleSheet, Image,TouchableOpacity } from 'react-native';

function Post({ feed, onPress, postsCount }) {
    const [isLoading, setIsLoading] = useState(true);
    return (
        <View style={{ width: postsCount > 2 ?  '32%': '60%', margin: 2,}}>
            <TouchableOpacity  onPress={onPress}>
                <Image
                    style={styles.image}
                    source={{ uri: feed.image_urls[0],cache: 'force-cache' }}
                    onLoadStart={() => setIsLoading(true)}
                    onLoadEnd={() => setIsLoading(false)}
                />
            </TouchableOpacity>
            {isLoading && <View style={styles.skeleton} />}
        </View>
    );
}

const styles = StyleSheet.create({
    image: {
        height: 140,
        width: "100%",
    },
    skeleton: {
        height: 140,
        width: '100%',
        backgroundColor: '#E1E9EE',
        position: 'absolute',
        zIndex: 1,
    },
});

export default Post;