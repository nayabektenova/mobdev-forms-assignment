import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const EMPLOYEE_FORMS_FILE = FileSystem.documentDirectory + 'employee_forms.json';

export default function EmployeesScreen() {
  const router = useRouter();
  const [employees, setEmployees] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const isSignedIn = await FileSystem.readAsStringAsync(FileSystem.documentDirectory + 'signed_in.txt').catch(() => 'false');
      if (isSignedIn !== 'true') {
        router.replace('/screens/SignInScreen');
        return;
      }
      try {
        const info = await FileSystem.getInfoAsync(EMPLOYEE_FORMS_FILE);
        if (info.exists) {
          const content = await FileSystem.readAsStringAsync(EMPLOYEE_FORMS_FILE);
          setEmployees(JSON.parse(content));
        }
      } catch (e) {
        console.error('Error reading employee forms:', e);
      }
    })();
  }, []);

  const handleDelete = async (index: number) => {
    try {
      const updatedEmployees = employees.filter((_, idx) => idx !== index);
      setEmployees(updatedEmployees);
      await FileSystem.writeAsStringAsync(EMPLOYEE_FORMS_FILE, JSON.stringify(updatedEmployees));
    } catch (e) {
      alert('Error deleting employee');
    }
  };

  return (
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
      <ScrollView contentContainerStyle={[styles.container, { justifyContent: 'flex-start' }]}>
        <View style={styles.header}>
          <Text style={styles.header}>Employees</Text>
        </View>
        {employees.length === 0 ? (
          <Text style={styles.empty}>No employee records found.</Text>
        ) : (
          employees.map((emp, idx) => (
            <View key={idx} style={styles.employeeItem}>
              <Text style={styles.employeeName}>{emp.firstName} {emp.lastName}</Text>
              <View style={styles.emailRow}>
                <Text style={styles.employeePosition}>Email: {emp.email}</Text>
                <TouchableOpacity
                  onPress={() => handleDelete(idx)}
                  style={styles.deleteIconButton}
                  accessibilityLabel="Delete Employee"
                >
                  <Ionicons name="trash" size={22} color="#fff" style={styles.deleteIcon} />
                </TouchableOpacity>
              </View>
              <Text style={styles.employeePosition}>Phone: {emp.phone}</Text>
              <Text style={styles.employeePosition}>Department: {emp.department}</Text>
              <Text style={styles.employeePosition}>Hire Date: {emp.hireDate}</Text>
            </View>
          ))
        )}
      </ScrollView>
      <View style={styles.bottomButtonWrapper}>
        <TouchableOpacity
          onPress={() => router.push('/screens/FormScreen')}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryButtonText}>Add Employee</Text>
        </TouchableOpacity>
      </View>
    </View>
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 16,
    marginTop: 32,
    marginBottom: 32,
  },
  primaryButton: {
    marginTop: 0,
    paddingVertical: 18,
    borderRadius: 12,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    shadowColor: '#2563eb',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    minWidth: 180,
    alignSelf: 'flex-end',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  employeeItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#4A90E2',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 0,
  },
  employeeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 6,
  },
  employeePosition: {
    fontSize: 14,
    fontWeight: '400',
    color: '#4A90E2',
    marginBottom: 2,
  },
  deleteIconButton: {
    marginLeft: 0, 
    backgroundColor: '#e53e3e',
    borderRadius: 20,
    padding: 6, 
    marginTop: 0,
    alignItems: 'center',
  },
  deleteIcon: {
  },
  empty: {
    textAlign: 'center',
    color: '#4A90E2',
    fontSize: 16,
    marginTop: 48,
    fontWeight: '500',
    paddingHorizontal: 32,
  },
  bottomButtonWrapper: {
    position: 'absolute',
    bottom: 32,
    left: 0,
    right: 0,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
  },
});