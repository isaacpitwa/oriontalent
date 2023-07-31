import React from 'react';
import { useFormikContext } from 'formik';

import AppButton from '../AppButton';
import Button from '../PaperComponents/Button';

function SubmitButton({ title }) {
    const { handleSubmit } = useFormikContext();

    return (
        <Button title={title} onPress={handleSubmit}/>
    );
}

export default SubmitButton;
