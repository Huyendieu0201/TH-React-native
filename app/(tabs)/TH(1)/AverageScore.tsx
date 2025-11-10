import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function AverageScore() {
  const [math, setMath] = useState('');
  const [physics, setPhysics] = useState('');
  const [chemistry, setChemistry] = useState('');
  const [average, setAverage] = useState<number | null>(null);

  const calculateAverage = () => {
    const m = parseFloat(math);
    const p = parseFloat(physics);
    const c = parseFloat(chemistry);

    if (isNaN(m) || isNaN(p) || isNaN(c)) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ điểm hợp lệ!');
      return;
    }

    const avg = (m + p + c) / 3;
    setAverage(avg);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Tính điểm trung bình</Text>

        <TextInput
          style={styles.input}
          placeholder="Điểm Toán"
          keyboardType="numeric"
          value={math}
          onChangeText={setMath}
          placeholderTextColor="#555"
        />
        <TextInput
          style={styles.input}
          placeholder="Điểm Lý"
          keyboardType="numeric"
          value={physics}
          onChangeText={setPhysics}
          placeholderTextColor="#555"
        />
        <TextInput
          style={styles.input}
          placeholder="Điểm Hóa"
          keyboardType="numeric"
          value={chemistry}
          onChangeText={setChemistry}
          placeholderTextColor="#555"
        />

        <View style={{ marginVertical: 10 }} />
        <View style={{borderRadius: 40, overflow: 'hidden'}}>
          <Button  title="Tính trung bình" onPress={calculateAverage} color="#3366ff" />
        </View>

        {average !== null && (
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>Điểm trung bình</Text>
            <Text style={styles.resultValue}>{average.toFixed(2)}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: 'black' },
  input: {
    borderWidth: 1,
    borderColor: '#3366ff',
    borderRadius: 25,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  resultBox: {
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.4)',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
    color: '#333',
    marginBottom: 5,
    fontWeight: '600',
  },
  resultValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3366ff',
  },
});
