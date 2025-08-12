import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList } from "react-native";
import { API_BASE } from "../../constants/Api";

type Form = {
  id: number;
  name: string;
  email: string;
  message: string;
};

export default function FormScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [forms, setForms] = useState<Form[]>([]);

  const fetchForms = async () => {
    try {
      const res = await fetch(`${API_BASE}/forms`);
      const data = await res.json();
      setForms(data);
    } catch (error) {
      console.error(error);
    }
  };

  const submitForm = async () => {
    try {
      await fetch(`${API_BASE}/forms`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      setName("");
      setEmail("");
      setMessage("");
      fetchForms();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text>Name:</Text>
      <TextInput value={name} onChangeText={setName} style={{ borderWidth: 1, marginBottom: 10 }} />

      <Text>Email:</Text>
      <TextInput value={email} onChangeText={setEmail} style={{ borderWidth: 1, marginBottom: 10 }} />

      <Text>Message:</Text>
      <TextInput value={message} onChangeText={setMessage} style={{ borderWidth: 1, marginBottom: 10 }} />

      <Button title="Submit" onPress={submitForm} />

      <Text style={{ marginTop: 20, fontWeight: "bold" }}>Submitted Forms:</Text>
      <FlatList
        data={forms}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text>{item.name} - {item.email} - {item.message}</Text>
        )}
      />
    </View>
  );
}
