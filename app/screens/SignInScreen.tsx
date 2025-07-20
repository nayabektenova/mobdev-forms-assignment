import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as FileSystem from 'expo-file-system';
import { useRouter } from 'expo-router';
import { Formik } from 'formik';
import React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FormInput from '../../components/FormInput';
import { RootStackParamList } from '../../hooks/navigation';
import { SignInSchema, SignInValues } from '../../validation/AuthSchema';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'SignIn'>;

const USERS_FILE = FileSystem.documentDirectory + 'users.json';
const DARK_PLACEHOLDER = '#888';

async function checkCredentials(email: string, password: string) {
  try {
    const fileUri = USERS_FILE;
    const normalizedEmail = email.trim().toLowerCase();
    if (await FileSystem.getInfoAsync(fileUri).then(info => info.exists)) {
      const content = await FileSystem.readAsStringAsync(fileUri);
      const users = JSON.parse(content);
      return users.find((u: any) => u.email === normalizedEmail && u.password === password);
    }
    return null;
  } catch (e) {
    console.error('Error reading users:', e);
    return null;
  }
}

export default function SignInScreen() {
  const navigation = useNavigation<NavProp>();
  const router = useRouter();

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        <Text style={styles.header}>Sign In</Text>
        <Text style={styles.subheader}>Enter your credentials</Text>

        <Formik<SignInValues>
          initialValues={{ email: '', password: '' }}
          validationSchema={SignInSchema}
          onSubmit={async values => {
            const user = await checkCredentials(values.email, values.password);
            if (user) {
              await FileSystem.writeAsStringAsync(FileSystem.documentDirectory + 'signed_in.txt', 'true');
              router.push('/screens/FormScreen');
            } else {
              alert('Invalid credentials');
            }
          }}
        >
          {({ handleSubmit }) => (
            <>
              <FormInput name="email"    placeholder="Email"    keyboardType="email-address" style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />
              <FormInput name="password" placeholder="Password" secureTextEntry style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />

              <TouchableOpacity onPress={() => handleSubmit()} style={styles.button}>
                <Text style={styles.buttonText}>Sign In</Text>
              </TouchableOpacity>
              <View style={{ alignItems: 'center', marginTop: 16 }}>
                <Text style={{ color: '#666' }}>
                  Don't have an account?{' '}
                  <Text style={{ color: '#7B61FF', fontWeight: 'bold' }} onPress={() => router.push('/screens/SignUpScreen')}>
                    Sign Up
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
  flex:      { flex:1 },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 32,
    backgroundColor: '#f3f7fa',
  },
  header: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2563eb',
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
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#dbeafe', // Lighter border for better placeholder visibility
    shadowColor: '#dbeafe', // Lighter shadow for subtle effect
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
