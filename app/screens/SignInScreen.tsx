import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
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
import { SignInSchema, SignInValues } from "../../validation/AuthSchema";

const DARK_PLACEHOLDER = "#888";

async function setToken(token: string) {
  await SecureStore.setItemAsync("authToken", token);
}

export default function SignInScreen() {
  const router = useRouter();

  const initialValues: SignInValues = { email: "", password: "" };

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", android: undefined })}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Welcome back</Text>

        <Formik
          initialValues={initialValues}
          validationSchema={SignInSchema}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              const { token } = await api("/api/auth/signin", {
                method: "POST",
                body: JSON.stringify(values),
              });
              await setToken(token);
              router.replace("/screens/FormScreen"); // go to employee form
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

              <TouchableOpacity
                onPress={() => handleSubmit()}
                disabled={isSubmitting}
                style={[styles.button, isSubmitting && { opacity: 0.6 }]}
              >
                <Text style={styles.buttonText}>
                  {isSubmitting ? "Signing in…" : "Sign In"}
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
