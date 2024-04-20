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
            {isSubmitting ? (
                <ActivityIndicator   size={33} animating={true} color={colours.primary}/>
            ) : (
                <Button testID="submit-button" title={title} onPress={handlePress} disabled={disabled || isSubmitting} />
            )}
        </>
    );
}

export default SubmitButton;
