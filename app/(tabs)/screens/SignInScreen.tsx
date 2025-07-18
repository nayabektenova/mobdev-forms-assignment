import { Formik } from 'formik';
import React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FormInput from '../../../components/FormInput';

export default function SignInScreen() {
  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      <View style={styles.container}>
        <Text style={styles.header}>Sign In</Text>
        <Text style={styles.subheader}>Enter your credentials to continue</Text>

        <Formik
          initialValues={{ email: '', password: '' }}
          onSubmit={values => console.log('Sign in with', values)}
        >
          {({ handleSubmit }) => (
            <>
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

              <TouchableOpacity onPress={() => handleSubmit()} style={styles.button}>
                <Text style={styles.buttonText}>Sign In</Text>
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
    backgroundColor: '#eef2f5',
  },
  header: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2D3A4B',
    marginBottom: 8,
    letterSpacing: 1,
    textAlign: 'center',
  },
  subheader: {
    fontSize: 16,
    color: '#4A90E2',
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
    borderColor: '#dbeafe',
    shadowColor: '#4A90E2',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  button: {
    marginTop: 16,
    paddingVertical: 16,
    borderRadius: 10,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    shadowColor: '#2563eb',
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
