import React from "react";
import { useFormikContext } from 'formik';

import ImageInput from "../ImageInput";

function FormSingleImagePicker({name}){

    const {errors, setFieldValue, touched, values} = useFormikContext();

    const imageURI = name;

    const handleAdd = (uri) => {
        setFieldValue(name,[uri, imageURI]);
    }

    const handleRemove = (uri) => {
        setFieldValue(name, null);
    }

    return(
        <>
            <ImageInput 
                onChangeImage={handleAdd}
                imageUri={""}
            />
        </>
    )
}

export default FormSingleImagePicker;
