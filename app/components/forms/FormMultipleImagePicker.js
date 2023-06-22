import React from 'react'
import {useFormikContext} from 'formik';

import MultipleImageInput from '../MultipleImageInput';
import ErrorMessage from './ErrorMessage';

function FormMultipleImagePicker({name, style}) {
    const {errors, setFieldValue, touched, values} = useFormikContext();
    const imageUris = values[name];

    const handleAdd = (uri) => {
        setFieldValue(name, [...imageUris, uri]);
      }
    
      const handleRemove = (uri) => {
        setFieldValue(name, imageUris.filter(imageUri => imageUri !== uri));
      }

    return (
        <>
            <MultipleImageInput 
                imageUris={imageUris}
                onAddImage={handleAdd}
                onRemoveImage={handleRemove}
                style={style}
            />
            <ErrorMessage error={errors[name]} visible={touched[name]} />
        </>
    )
}

export default FormMultipleImagePicker;