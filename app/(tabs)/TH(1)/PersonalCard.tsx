import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function PersonalCard() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={{ uri: 'https://i.pinimg.com/736x/2c/8c/1e/2c8c1e9ce2b4b28bf2e73bc52325bce9.jpg' }} // ảnh đại diện
          style={styles.avatar}
        />
        <Text style={styles.name}>Nguyễn Diệu</Text>
        <Text style={styles.job}>Front-end Developer</Text>
        <Text style={styles.contact}>Email: nguyen.dieu@example.com</Text>
        <Text style={styles.contact}>Phone: 0123 456 789</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f4f8',
  },
  card: {
    width: 300,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 20, // bo góc
    alignItems: 'center',
    shadowColor: '#000', // đổ bóng
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5, // cho Android
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50, // hình tròn
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 5,
  },
  job: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  contact: {
    fontSize: 16,
    color: '#333',
  },
});
