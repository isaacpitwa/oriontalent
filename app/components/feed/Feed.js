import { Image, View, StyleSheet } from 'react-native'

import colours from '../../config/colours';

function Feed({avatar}){
    return(
        <View style={styles.container}>
            {avatar && <Image style={styles.image} source={avatar} />}
            <View style={styles.detailsContainer}>

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container :{
        alignItems: "center",
        flexDirection: "row",
        padding: 15, 
        backgroundColor: colours.light
    },
    detailsContainer:{
        flex: 1,
        marginLeft: 10 ,
        justifyContent: "center"
    },
    image :{
        width: 70,
        height : 70,
        borderRadius: 35
    }
})

export default Feed;