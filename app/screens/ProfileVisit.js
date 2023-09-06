import { View, Text } from 'react-native';

function ProfileVisit({route}){
    const { data } = route.params;

    return(
        <View>
            <Text>ProfileVisit</Text>
            <Text>{JSON.stringify(data)}</Text>
        </View>
    )
}

export default ProfileVisit;