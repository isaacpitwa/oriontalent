import React, {useState} from 'react';
import { useFormikContext } from 'formik';
import {ActivityIndicator}  from 'react-native-paper';
import Button from '../PaperComponents/Button';
import colours from '../../config/colours';


function SubmitButton({ title, disabled }) {
    const { handleSubmit, isSubmitting } = useFormikContext();
    const [loading, setLoading] = useState(false);

    const handlePress = async () => {
        setLoading(true);
        await handleSubmit();
        setLoading(false);
    };

    return (
        <>
            {loading ? (
                <ActivityIndicator   size={33} animating={true} color={colours.primary}/>
            ) : (
<<<<<<< HEAD
                <Button title={title} onPress={handlePress} disabled={disabled || isSubmitting} />
=======
                <Button testID="submit-button" title={title} onPress={handlePress} disabled={disabled || isSubmitting} />
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
            )}
        </>
    );
}

export default SubmitButton;
