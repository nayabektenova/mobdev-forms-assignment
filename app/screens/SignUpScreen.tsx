import * as FileSystem from 'expo-file-system';
import { useRouter } from 'expo-router';
import { Formik } from 'formik';
import React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FormInput from '../../components/FormInput';
import { SignUpSchema, SignUpValues } from '../../validation/AuthSchema';

const USERS_FILE = FileSystem.documentDirectory + 'users.json';
const DARK_PLACEHOLDER = '#888';

async function saveUser(user: SignUpValues) {
  try {
    const fileUri = USERS_FILE;
    let users: SignUpValues[] = [];
    if (await FileSystem.getInfoAsync(fileUri).then(info => info.exists)) {
      const content = await FileSystem.readAsStringAsync(fileUri);
      users = JSON.parse(content);
    }
    // Check for duplicate email
    if (users.some(u => u.email.trim().toLowerCase() === user.email.trim().toLowerCase())) {
      throw new Error('Email already exists');
    }
    users.push({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email.trim().toLowerCase(),
      password: user.password,
      confirm: user.confirm
    });
    await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(users));
  } catch (e) {
    throw e;
  }
}

export default function SignUpScreen() {
  const router = useRouter();

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        <Text style={styles.header}>Create Account</Text>
        <Text style={styles.subheader}>Fill in your details</Text>

        <Formik<SignUpValues>
          initialValues={{ firstName: '', lastName: '', email: '', password: '', confirm: '' }}
          validationSchema={SignUpSchema}
          onSubmit={async values => {
            try {
              await saveUser(values);
              router.push('/screens/SignInScreen');
            } catch (e: any) {
              alert(e.message || 'Error signing up');
            }
          }}
        >
          {({ handleSubmit }) => (
            <>
              <FormInput name="firstName" placeholder="First Name" style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />
              <FormInput name="lastName"  placeholder="Last Name"  style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />
              <FormInput name="email"     placeholder="Email"       keyboardType="email-address" style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />
              <FormInput name="password"  placeholder="Password"    secureTextEntry style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />
              <FormInput name="confirm"   placeholder="Confirm Password" secureTextEntry style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />

              <TouchableOpacity onPress={() => handleSubmit()} style={styles.button}>
                <Text style={styles.buttonText}>Sign Up</Text>
              </TouchableOpacity>
              <View style={{ alignItems: 'center', marginTop: 16 }}>
                <Text style={{ color: '#666' }}>
                  Already have an account?{' '}
                  <Text style={{ color: '#2563eb', fontWeight: 'bold' }} onPress={() => router.push('/screens/SignInScreen')}>
                    Sign In
                  </Text>
                </Text>
              </View>
            </>
          )}
        </Formik>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 32,
    backgroundColor: '#f3f7fa',
  },
  header: {
    fontSize: 32,
    fontWeight: '800',
    color: '#7B61FF',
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
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#e0e7ff', // Lighter border for better placeholder visibility
    shadowColor: '#e0e7ff', // Lighter shadow for subtle effect
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    color: '#111', // Keep text dark for input value
    fontWeight: '600',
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
