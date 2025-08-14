import { useRouter } from "expo-router";
import { Formik } from "formik";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import FormInput from "../../components/FormInput";
import { api } from "../../constants/Api";
import { SignUpSchema, SignUpValues } from "../../validation/AuthSchema";

const DARK_PLACEHOLDER = "#888";

export default function SignUpScreen() {
  const router = useRouter();

  const initialValues: SignUpValues = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: "",
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", android: undefined })}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Create account</Text>

        <Formik
          initialValues={initialValues}
          validationSchema={SignUpSchema}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              await api("/api/auth/signup", {
                method: "POST",
                body: JSON.stringify({
                  firstName: values.firstName,
                  lastName: values.lastName,
                  email: values.email,
                  password: values.password,
                }),
              });
              alert("Account created. Please sign in.");
              router.replace("/screens/SignInScreen");
            } catch (e: any) {
              alert(e.message);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ handleSubmit, isSubmitting }) => (
            <View style={{ gap: 12 }}>
              <FormInput
                name="firstName"
                placeholder="First name"
                style={styles.input}
                placeholderTextColor={DARK_PLACEHOLDER}
              />
              <FormInput
                name="lastName"
                placeholder="Last name"
                style={styles.input}
                placeholderTextColor={DARK_PLACEHOLDER}
              />
              <FormInput
                name="email"
                placeholder="Email"
                autoCapitalize="none"
                style={styles.input}
                placeholderTextColor={DARK_PLACEHOLDER}
              />
              <FormInput
                name="password"
                placeholder="Password"
                secureTextEntry
                textContentType="oneTimeCode"
                style={styles.input}
                placeholderTextColor={DARK_PLACEHOLDER}
              />
              <FormInput
                name="confirm"
                placeholder="Confirm password"
                secureTextEntry
                textContentType="oneTimeCode"
                style={styles.input}
                placeholderTextColor={DARK_PLACEHOLDER}
              />

              <TouchableOpacity
                onPress={() => handleSubmit()}
                disabled={isSubmitting}
                style={[styles.button, isSubmitting && { opacity: 0.6 }]}
              >
                <Text style={styles.buttonText}>
                  {isSubmitting ? "Creating…" : "Sign Up"}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </Formik>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 16, flexGrow: 1, justifyContent: "center" },
  title: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 8,
  },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 12, borderRadius: 10 },
  button: {
    backgroundColor: "#7B61FF",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#7B61FF",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
