import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Profile</Text>

      <Text style={styles.label}>Name:</Text>
      <Text style={styles.value}>Charles Clark Krisbert P. Lugay</Text>

      <Text style={styles.label}>Age:</Text>
      <Text style={styles.value}>20</Text>

      <Text style={styles.label}>Course/Year/Section:</Text>
      <Text style={styles.value}>BS Computer Science, 3rd Year, Section 4</Text>

      <Text style={styles.label}>About Me:</Text>
      <Text style={styles.value}>
        Passionate about technology and software development. I enjoy
        problem-solving and learning new programming languages.
      </Text>

      <Text style={styles.label}>Achievements:</Text>
      <Text style={styles.value}>- Dean's Lister (2022, 2023)</Text>
      <Text style={styles.value}>- Hackathon Winner (2023)</Text>
      <Text style={styles.value}>- Student Council Member (2022)</Text>

      <Text style={styles.label}>Skills:</Text>
      <Text style={styles.value}>- JavaScript</Text>
      <Text style={styles.value}>- React Native</Text>
      <Text style={styles.value}>- Python</Text>
      <Text style={styles.value}>- Web Development</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 14,
    marginBottom: 2,
  },
  value: {
    fontSize: 14,
    color: '#222',
  },
});