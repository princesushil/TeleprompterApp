import AsyncStorage from '@react-native-async-storage/async-storage';
import { Script } from '../types/script.types';

const STORAGE_KEY = 'TELEPROMPTER_SCRIPTS';

export const StorageService = {
  async getScripts(): Promise<Script[]> {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  async saveScript(script: Script): Promise<void> {
    const existing = await this.getScripts();
    const updated = [script, ...existing];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },

  async deleteScript(id: string): Promise<void> {
    const existing = await this.getScripts();
    const filtered = existing.filter(s => s.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },
};
