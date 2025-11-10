import React, { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function ColorChanger() {
  const [color, setColor] = useState(getRandomColor());

  // Hàm tạo màu ngẫu nhiên
  function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let c = '#';
    for (let i = 0; i < 6; i++) {
      c += letters[Math.floor(Math.random() * 16)];
    }
    return c;
  }

  // Hàm đổi màu khi nhấn nút
  const changeColor = () => {
    setColor(getRandomColor());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đổi màu ngẫu nhiên 🎨</Text>
      <View style={[styles.colorBox, { backgroundColor: color }]} />
      <Button title="Đổi màu" onPress={changeColor} color="#3366ff" />
      <Text style={styles.colorText}>Màu hiện tại: {color}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f4f8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  colorBox: {
    width: 200,
    height: 200,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  colorText: {
    marginTop: 10,
    fontSize: 16,
  },
});
