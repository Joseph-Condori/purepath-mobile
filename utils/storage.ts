import AsyncStorage from "@react-native-async-storage/async-storage";

export const AppStorage = {
  prefix: "purepath_prefs_",

  async save(key: string, value: any) {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(this.prefix + key, jsonValue);
    } catch (e) {
      console.error("Error guardando en AsyncStorage", e);
    }
  },

  async load(key: string, defaultValue: any) {
    try {
      const stored = await AsyncStorage.getItem(this.prefix + key);
      return stored !== null ? JSON.parse(stored) : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  },
};
