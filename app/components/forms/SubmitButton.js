import React from 'react';
import { useFormikContext } from 'formik';

import Button from '../PaperComponents/Button';

function SubmitButton({ title, disabled }) {
    const { handleSubmit } = useFormikContext();

    return (
        <Button title={title} onPress={handleSubmit} disabled={disabled} />
    );
}

export default SubmitButton;
