import React, { useState } from 'react';
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface Task {
  id: string;
  title: string;
}

export default function TodoList() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = () => {
    if (!task.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập công việc!');
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: task.trim(),
    };

    setTasks([newTask, ...tasks]);
    setTask('');
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleLongPress = (id: string) => {
    Alert.alert('Xóa công việc', 'Bạn có chắc muốn xóa không?', [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => deleteTask(id) },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách công việc 📝</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập công việc mới"
          value={task}
          onChangeText={setTask}
          placeholderTextColor="#555"
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.taskCard}
            onLongPress={() => handleLongPress(item.id)}
          >
            <Text style={styles.taskText}>{item.title}</Text>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => deleteTask(item.id)}
            >
              <Text style={styles.deleteButtonText}>X</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20, color: 'black' }}>
            Chưa có công việc nào
          </Text>
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: 'black',
    marginTop: 40,
  },
  inputContainer: { flexDirection: 'row', marginBottom: 20, alignItems: 'center' },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'green',
    borderRadius: 25,
    padding: 12,
    marginRight: 10,
    backgroundColor: 'rgba(255,255,255,0.3)',
    color: '',
    fontSize: 16,
    paddingHorizontal: 20,
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#3366ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: { fontSize: 28, color: '#fff', fontWeight: 'bold' },
  taskCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 15,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 5,
    elevation: 3,
  },
  taskText: { fontSize: 18, color: 'black', flex: 1 },
  deleteButton: {
    backgroundColor: '#ff4d4d',
    borderRadius: 15,
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  deleteButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
