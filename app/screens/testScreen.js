import {Text} from "react-native"
import Screen from "../components/Screen"
import ActivityIndicator from "../components/ActivityIndicator";
function TestScreen(){
    return(
        <Screen>
            <ActivityIndicator visible={true}  size="small"/>
        </Screen>
    )
}

export default TestScreen;