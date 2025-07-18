import { useField } from 'formik';
import React from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from 'react-native';

interface FormInputProps extends TextInputProps {
  name: string;
}

const FormInput: React.FC<FormInputProps> = ({ name, ...props }) => {
  const [field, meta, helpers] = useField<string>(name);
  const showError = meta.touched && !!meta.error;

  return (
    <View style={styles.wrapper}>
      <TextInput
        style={[styles.input, showError && styles.errorInput]}
        value={field.value}
        onChangeText={helpers.setValue}
        onBlur={() => helpers.setTouched(true)}
        {...props}
      />
      {showError && <Text style={styles.errorText}>{meta.error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper:    { marginBottom: 16 },
  input:      { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 4 },
  errorInput: { borderColor: 'red' },
  errorText:  { color: 'red', marginTop: 4 },
});

export default FormInput;
