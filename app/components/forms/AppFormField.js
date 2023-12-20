import React from 'react';
import { useFormikContext } from 'formik';

import AppTextInput from '../AppTextInput';
import ErrorMessage from './ErrorMessage';

function AppFormField({name, width, userExist, ...otherProps}) {
    const { setFieldTouched, setFieldValue , errors, touched, values } = useFormikContext();
    return (
      <>
        <AppTextInput
          {...otherProps}
          onBlur={() => setFieldTouched(name)}
          onChangeText={(text) => setFieldValue(name, text)}
          value={values[name]}
          width={width}
          userExist={name == "username" ? userExist(values[name]) : null}
        />
        <ErrorMessage error={errors[name]} visible={touched[name]} />
      </>
    );
}

export default AppFormField;
