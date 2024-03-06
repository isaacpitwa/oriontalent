import React from 'react'
import {useFormikContext} from 'formik';

import MultipleMediaInput from '../MultipleMediaInput';
import ErrorMessage from './ErrorMessage';

function FormMultipleMediaPicker({name, style}) {
    const {errors, setFieldValue, touched, values} = useFormikContext();
    const mediaCollection = values[name];

    const handleAdd = (uri) => {
        setFieldValue(name, [...mediaCollection, {...uri}]);
      }
    
      const handleRemove = ({uri}) => {
        setFieldValue(name, mediaCollection.filter(media => media.uri !== uri));
      }

    return (
        <>
            <MultipleMediaInput 
                mediaCollection={mediaCollection}
                onAddMedia={handleAdd}
                onRemoveMedia={handleRemove}
                style={style}
            />
            <ErrorMessage error={errors[name]} visible={touched[name]} />
        </>
    )
}

export default FormMultipleMediaPicker;