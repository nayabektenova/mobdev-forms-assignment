import * as FileSystem from 'expo-file-system';
import { Formik } from 'formik';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import FormInput from '../../components/FormInput';
import {
  EmployeeFormSchema,
  EmployeeFormValues,
} from '../../validation/FormSchema';

const EMPLOYEE_FORMS_FILE = FileSystem.documentDirectory + 'employee_forms.json';
const DARK_PLACEHOLDER = '#888';

async function saveEmployeeForm(form: EmployeeFormValues) {
  try {
    const fileUri = EMPLOYEE_FORMS_FILE;
    let forms: EmployeeFormValues[] = [];
    if (await FileSystem.getInfoAsync(fileUri).then(info => info.exists)) {
      const content = await FileSystem.readAsStringAsync(fileUri);
      forms = JSON.parse(content);
    }
    forms.push(form);
    await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(forms));
  } catch (e) {
    console.error('Error saving employee form:', e);
  }
}

export default function EmployeeFormScreen() {
  const router = require('expo-router').useRouter();
  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={{ flex: 1 }}>
        <TouchableOpacity
          onPress={async () => {
            await FileSystem.writeAsStringAsync(FileSystem.documentDirectory + 'signed_in.txt', 'false');
            alert('Logged out!');
            router.replace('/screens/LandingScreen');
          }}
          style={styles.logoutButton}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.header}>Employee Information</Text>
          <Text style={styles.subheader}>Please fill out the details below</Text>
          <Formik<EmployeeFormValues>
            initialValues={{
              firstName: '',
              lastName: '',
              email: '',
              phone: '',
              department: '',
              hireDate: '',
            }}
            validationSchema={EmployeeFormSchema}
            onSubmit={async (values, { resetForm }) => {
              await saveEmployeeForm(values);
              alert('Employee data saved!');
              resetForm();
            }}
          >
            {({ handleSubmit }) => (
              <>
                <FormInput name="firstName" placeholder="First Name" style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />
                <FormInput name="lastName"  placeholder="Last Name"  style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />
                <FormInput name="email"     placeholder="Email"       keyboardType="email-address" style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />
                <FormInput name="phone"     placeholder="Phone Number" keyboardType="phone-pad" style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />
                <FormInput name="department"placeholder="Department"  style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />
                <FormInput name="hireDate"  placeholder="Hire Date (YYYY-MM-DD)" style={styles.input} placeholderTextColor={DARK_PLACEHOLDER} />
                <TouchableOpacity onPress={() => handleSubmit()} style={styles.button}>
                  <Text style={styles.buttonText}>Submit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => router.push('/screens/EmployeesScreen')}
                  style={styles.employeesButton}
                >
                  <Text style={styles.employeesText}>View Employees</Text>
                </TouchableOpacity>
              </>
            )}
          </Formik>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 32,
    backgroundColor: '#f3f7fa',
  },
  header: {
    fontSize: 36,
    fontWeight: '900',
    color: '#2563eb',
    marginBottom: 32,
    textAlign: 'center',
    letterSpacing: 1,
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
    borderColor: '#e0e7ff',
    shadowColor: '#e0e7ff',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    color: '#111',
    fontWeight: '600',
  },
  logoutButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    backgroundColor: '#e53e3e',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 16,
    alignItems: 'center',
    minWidth: 70,
  },
  logoutText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  button: {
    marginTop: 24,
    paddingVertical: 18,
    borderRadius: 12,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    shadowColor: '#2563eb',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    minWidth: 180,
    alignSelf: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  employeesButton: {
    marginTop: 24,
    marginBottom: 24,
    paddingVertical: 18,
    borderRadius: 12,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    shadowColor: '#2563eb',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    minWidth: 180,
    alignSelf: 'center',
  },
  employeesText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
});
