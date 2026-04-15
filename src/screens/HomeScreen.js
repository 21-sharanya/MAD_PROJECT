import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function HomeScreen({ navigation }) {

  const [place, setPlace] = useState('');

  return (
    <View style={styles.container}>

      <Text style={styles.title}>🌊 Tsunami Risk</Text>
      <Text style={styles.subtitle}>Search by Location</Text>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Enter place (e.g. Japan)"
          placeholderTextColor="#aaa"
          value={place}
          onChangeText={setPlace}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Details', { place })}
        >
          <Text style={styles.buttonText}>Check Risk</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        Uses real-time earthquake data 🌍
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: 28,
    color: '#38bdf8',
    fontWeight: 'bold'
  },
  subtitle: {
    fontSize: 16,
    color: '#cbd5f5',
    marginBottom: 25
  },
  card: {
    width: '85%',
    backgroundColor: '#1e293b',
    padding: 20,
    borderRadius: 15
  },
  input: {
    borderWidth: 1,
    borderColor: '#334155',
    color: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15
  },
  button: {
    backgroundColor: '#38bdf8',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold'
  },
  footer: {
    marginTop: 20,
    color: '#94a3b8',
    fontSize: 12
  }
});