import React, { useState } from "react";

import SingleImageInput from "./SingleImageInput";

function ProfileImageEdit({imageUri, style}) {
    const [uri, setUri] = useState(imageUri);
    console.log(imageUri);
    const handleAdd = (uri) => {
        setUri(uri);
    }

    const handleRemove = () => {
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
        </>
    )

}

export default ProfileImageEdit;