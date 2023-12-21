import React, { useState } from "react";

import SingleImageInput from "./SingleImageInput";

function ProfileImageEdit({imageUri, style}) {
    const [uri, setUri] = useState(imageUri);
    const handleAdd = (uri) => {
        setUri(uri);
    }

    const handleRemove = () => {
        setUri(null);
    }

    return(
        <>
            <SingleImageInput
<<<<<<< HEAD
=======
                testID = "profile-image-edit"
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
                onAddImage={handleAdd}
                onRemoveImage={handleRemove}
                imageUri={uri}
                style={style}
            />
        </>
    )

}

export default ProfileImageEdit;