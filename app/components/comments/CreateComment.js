import { View, StyleSheet } from 'react-native'
import AppForm from '../forms/AppForm';
import AppFormField from '../forms/AppFormField';
import SubmitButton from '../forms/SubmitButton';
import { Avatar } from 'react-native-paper';
import useAuth from '../../auth/useAuth';

function CreateComment({onCommentSubmit}){  

    const { user } = useAuth();

    const handleSubmit = async (values) => {
        console.log(values);
        onCommentSubmit();
    }

        return(
            <View>
                <AppForm
                    initialValues={{
                        comment: ""
                    }}
                    onSubmit={handleSubmit}
                >
                    <View style={styles.mainSection}>
                        <View style={styles.avatar}>
                            <Avatar.Image size={40}source={{
                                    uri: user.profileImage
                                }}
                            />
                        </View>
                        <AppFormField
                            autoCapitalize="none"
                            autoCorrect={false}
                            icon="comment"
                            keyboardType="default"
                            placeholder="What do you think?"
                            name="comment"
                            width="90%"
                            textContentType="none"
                        />
                    </View>
                    <View>
                        <SubmitButton title="Post!" />
                    </View>

                </AppForm>
            </View>
        )
}

const styles = StyleSheet.create({
    avatar: {
        marginRight: 10,
    },
    mainSection: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        padding: 10,
    },
})

export default CreateComment;