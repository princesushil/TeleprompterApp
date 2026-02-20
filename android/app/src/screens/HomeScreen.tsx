import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Script } from '../types/script.types';
import { StorageService } from '../services/storage.service';
import { Colors } from '../constants/color';
import { PermissionsAndroid, Platform } from 'react-native';


 

export default function HomeScreen({ navigation }: any) {
  const [scripts, setScripts] = useState<Script[]>([]);
  const [loading, setLoading] = useState(false);

  const loadScripts = async () => {
    try {
      setLoading(true);
      const data = await StorageService.getScripts();
      setScripts(data);
    } catch (error) {
      console.log('Error loading scripts:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadScripts();
    }, [])
  );

  const renderItem = ({ item }: { item: Script }) => (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.card}
      onPress={() =>
        navigation.navigate('Teleprompter', { script: item })
      }
    >
      <Text style={styles.title}>{item.title}</Text>

      <Text numberOfLines={2} style={styles.preview}>
        {item.content}
      </Text>

      <Text style={styles.date}>
        {new Date(item.createdAt).toLocaleDateString()}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Scripts 🎬</Text>

      <FlatList
        data={scripts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={loadScripts} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Scripts Yet</Text>
            <Text style={styles.emptyText}>
              Tap the + button to create your first script 🚀
            </Text>
          </View>
        }
        contentContainerStyle={
          scripts.length === 0 && { flex: 1 }
        }
      />

      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.floatingButton}
        onPress={() => navigation.navigate('CreateScript')}
      >
        <Text style={styles.floatingText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    color: Colors.textPrimary,
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    backgroundColor: Colors.card,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '600',
  },
  preview: {
    color: Colors.textSecondary,
    marginTop: 8,
    fontSize: 14,
  },
  date: {
    color: Colors.textSecondary,
    marginTop: 10,
    fontSize: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '600',
  },
  emptyText: {
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: Colors.accent,
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: Colors.accent,
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  floatingText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
});
