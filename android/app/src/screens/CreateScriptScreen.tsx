import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StorageService } from '../services/storage.service';
import { Script } from '../types/script.types';
import { v4 as uuid } from 'uuid';
import { useNavigation } from '@react-navigation/native';


export default function CreateScriptScreen() {
  const [script, setScript] = useState('');
const navigation = useNavigation<any>();

const handleSave = async () => {
  if (!script.trim()) return;

  const newScript: Script = {
    id: Date.now().toString(),
    title: script.slice(0, 30),
    content: script,
    createdAt: Date.now(),
  };

  await StorageService.saveScript(newScript);
  navigation.goBack();
};



  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Create Script</Text>
        <Text style={styles.counter}>{script.length} characters</Text>
      </View>

      <TextInput
        style={styles.input}
        multiline
        placeholder="Start writing your script..."
        placeholderTextColor="#666"
        value={script}
        onChangeText={setScript}
        autoFocus
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Save Script</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
  },
  counter: {
    color: '#888',
    marginTop: 4,
  },
  input: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    color: '#fff',
    fontSize: 18,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: '#FF0050',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  saveText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
