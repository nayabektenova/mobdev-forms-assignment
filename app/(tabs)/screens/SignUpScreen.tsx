import { Formik } from 'formik';
import React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FormInput from '../../../components/FormInput';

export default function SignUpScreen() {
  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      <View style={styles.container}>
        <Text style={styles.header}>Create Account</Text>
        <Text style={styles.subheader}>Fill the form below to get started</Text>

        <Formik
          initialValues={{
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirm: '',
          }}
          onSubmit={values => console.log('Sign up with', values)}
        >
          {({ handleSubmit }) => (
            <>
              <FormInput name="firstName" placeholder="First Name" style={styles.input} />
              <FormInput name="lastName"  placeholder="Last Name"  style={styles.input} />
              <FormInput
                name="email"
                placeholder="Email"
                keyboardType="email-address"
                style={styles.input}
              />
              <FormInput
                name="password"
                placeholder="Password"
                secureTextEntry
                style={styles.input}
              />
              <FormInput
                name="confirm"
                placeholder="Confirm Password"
                secureTextEntry
                style={styles.input}
              />

              <TouchableOpacity onPress={() => handleSubmit()} style={styles.button}>
                <Text style={styles.buttonText}>Sign Up</Text>
              </TouchableOpacity>
            </>
          )}
        </Formik>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f3f7fa',
  },
  header: {
    fontSize: 32,
    fontWeight: '800',
    color: '#4B2D7B',
    marginBottom: 8,
    letterSpacing: 1,
    textAlign: 'center',
  },
  subheader: {
    fontSize: 16,
    color: '#7B61FF',
    marginBottom: 32,
    textAlign: 'center',
    fontWeight: '500',
  },
  input: {
    marginBottom: 18,
    borderRadius: 8,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e7ff',
    shadowColor: '#7B61FF',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  button: {
    marginTop: 16,
    paddingVertical: 16,
    borderRadius: 10,
    backgroundColor: '#7B61FF',
    alignItems: 'center',
    shadowColor: '#7B61FF',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
