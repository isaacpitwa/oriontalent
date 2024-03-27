import React, {useState} from "react";
import { useFormikContext } from 'formik';

import SingleImageInput from "../SingleImageInput";
import ErrorMessage from "./ErrorMessage";

function FormSingleImagePicker({name, style, defaultImageUri = null}){
    const {errors, setFieldValue, touched, values} = useFormikContext();
    // const imageURI = values[name] || defaultImageUri;
    const [uri, setUri] = useState(defaultImageUri);

    const handleAdd = (uri) => {
        setFieldValue(name, uri);
        setUri(uri)
    }

    const handleRemove = () => {
        setFieldValue(name, null);
                setUri(null);

    }

    return(
        <>
            <SingleImageInput 
                onAddImage={handleAdd}
                onRemoveImage={handleRemove}
                imageUri={uri}
                style={style}
            />
            <ErrorMessage error={errors[name]} visible={touched[name]} />
        </>
    )
}

export default FormSingleImagePicker;
