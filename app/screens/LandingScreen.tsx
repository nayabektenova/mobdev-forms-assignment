import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function LandingScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to{"\n"}Employee App</Text>
      <Text style={styles.subtitle}>Streamline your employee data</Text>

      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={[styles.button, styles.signInButton]}
          onPress={() => router.push('/screens/SignInScreen')}
        >
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.signUpButton]}
          onPress={() => router.push('/screens/SignUpScreen')}
        >
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:   { flex:1, justifyContent:'center', alignItems:'center', padding:24, backgroundColor:'#fff' },
  title:       { fontSize:32, fontWeight:'700', color:'#2563eb', marginBottom:8, textAlign:'center', letterSpacing:1 },
  subtitle:    { fontSize:16, color:'#7B61FF', marginBottom:32, textAlign:'center', fontWeight:'600' }, // Updated color and weight
  buttonGroup: { width:'100%' },
  button:      { paddingVertical:14, borderRadius:8, marginBottom:16, alignItems:'center', elevation:3 },
  signInButton:{ backgroundColor:'#4A90E2' },
  signUpButton:{ backgroundColor:'#7B61FF' },
  buttonText:  { color:'#fff', fontSize:16, fontWeight:'600' },
});
