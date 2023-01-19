import React from "react";
import { useFormikContext } from 'formik';

import ImageInput from "../ImageInput";

function FormSingleImagePicker(){

    const handleAdd = (uri) => {
        setFieldValue(uri);
      }


    return(
        <>
            <ImageInput 
                onChangeImage={(uri) => handleAdd(uri)}
            />
        </>
    )
}

export default FormSingleImagePicker;
