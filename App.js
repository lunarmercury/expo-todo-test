import React, { useState } from 'react';
import { FlatList, View, Text, StyleSheet, Platform, Keyboard } from 'react-native';
import { CheckBox, Input, Button } from '@rneui/themed';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 25 : 0,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  taskText: {
    fontSize: 18,
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    color: '#888',
  },
  inputRow: {
    flexDirection: 'row',
    marginVertical: 20,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    marginRight: 10,
  },
});

export default function App() {
  const [tasks, setTasks] = useState([
    { key: '1', completed: false, description: 'Buy groceries' },
    { key: '2', completed: true, description: 'Walk the dog' },
    { key: '3', completed: false, description: 'Read a book' },
  ]);

  const [newTask, setNewTask] = useState('');

  const toggleCompleted = (key) => {
    setTasks(tasks.map(task =>
      task.key === key ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    if (newTask.trim() === '') return;
    const newKey = (tasks.length + 1).toString();
    setTasks([...tasks, { key: newKey, completed: false, description: newTask.trim() }]);
    setNewTask('');
    Keyboard.dismiss();
  };

  const renderItem = ({ item }) => (
    <View style={styles.taskRow}>
      <CheckBox checked={item.completed} onPress={() => toggleCompleted(item.key)} />
      <Text style={[styles.taskText, item.completed && styles.taskTextCompleted]}>
        {item.description}
      </Text>
    </View>
  );
return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={item => item.key}
      />

      <View style={styles.inputRow}>
        <Input
          placeholder="New task"
          value={newTask}
          onChangeText={setNewTask}
          containerStyle={styles.input}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <Button title="Add" onPress={addTask} />
      </View>
    </View>
  );
}