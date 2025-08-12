import { Formik } from 'formik';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity
} from 'react-native';
import FormInput from '../../../components/FormInput';

export default function EmployeeFormScreen() {
  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Employee Information</Text>
        <Text style={styles.subheader}>
          Please fill out the details below
        </Text>

        <Formik
          initialValues={{
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            department: '',
            hireDate: '',
          }}
          onSubmit={values => console.log('Employee data:', values)}
        >
          {({ handleSubmit }) => (
            <>

              <FormInput
                name="firstName"
                placeholder="First Name"
                style={styles.input}
              />
              <FormInput
                name="lastName"
                placeholder="Last Name"
                style={styles.input}
              />
              <FormInput
                name="email"
                placeholder="Email"
                keyboardType="email-address"
                style={styles.input}
              />
              <FormInput
                name="phone"
                placeholder="Phone Number"
                keyboardType="phone-pad"
                style={styles.input}
              />
              <FormInput
                name="department"
                placeholder="Department"
                style={styles.input}
              />
              <FormInput
                name="hireDate"
                placeholder="Hire Date (YYYY-MM-DD)"
                style={styles.input}
              />

              <TouchableOpacity
                onPress={() => handleSubmit()}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Submit</Text>
              </TouchableOpacity>
            </>
          )}
        </Formik>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 32,
    backgroundColor: '#f3f7fa',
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
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  input: {
    marginBottom: 18,
    borderRadius: 8,
    backgroundColor: '#f8fafc',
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
