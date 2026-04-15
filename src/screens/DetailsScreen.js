import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ImageBackground
} from 'react-native';

export default function DetailsScreen({ route, navigation }) {

  const { place } = route.params;

  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState('');
  const [magnitude, setMagnitude] = useState('');
  const [bgImage, setBgImage] = useState('');

  useEffect(() => {
    fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson')
      .then(res => res.json())
      .then(data => {

        let found = false;

        for (let i = 0; i < data.features.length; i++) {
          const item = data.features[i];

          if (item.properties.place.toLowerCase().includes(place.toLowerCase())) {

            const mag = item.properties.mag;
            setMagnitude(mag);

            if (mag >= 7.5) {
              setResult("🌊 High Risk");
              setBgImage('https://images.unsplash.com/photo-1507525428034-b723cf961d3e'); // strong waves
            } else if (mag >= 6.5 && mag < 7.5) {
              setResult("⚠️ Moderate Risk");
              setBgImage('https://images.unsplash.com/photo-1500375592092-40eb2168fd21'); // ocean waves
            } else {
              setResult("✅ Low Risk");
              setBgImage('https://images.unsplash.com/photo-1506744038136-46273834b3fb'); // calm water
            }

            found = true;
            break;
          }
        }

        if (!found) {
          setResult("No data found");
          setBgImage('https://images.unsplash.com/photo-1493558103817-58b2924bce98');
        }

        setLoading(false);
      })
      .catch(() => {
        setResult("Error fetching data");
        setLoading(false);
      });

  }, []);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#38bdf8" />
        <Text style={{ color: '#fff' }}>Loading...</Text>
      </View>
    );
  }

  return (
    <ImageBackground source={{ uri: bgImage }} style={styles.background}>

      <View style={styles.overlay}>

        <Text style={styles.title}>Result</Text>

        <View style={styles.card}>
          <Text style={styles.text}>📍 {place}</Text>
          <Text style={styles.text}>Magnitude: {magnitude}</Text>
          <Text style={styles.result}>{result}</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}> Go Back</Text>
        </TouchableOpacity>

      </View>

    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center'
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  loading: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: 26,
    color: '#38bdf8',
    fontWeight: 'bold',
    marginBottom: 20
  },
  card: {
    width: '85%',
    backgroundColor: '#1e293b',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20
  },
  text: {
    fontSize: 18,
    color: '#e2e8f0',
    marginBottom: 10
  },
  result: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#fff'
  },
  button: {
    backgroundColor: '#38bdf8',
    padding: 12,
    borderRadius: 10,
    width: '50%',
    alignItems: 'center'
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold'
  }
});