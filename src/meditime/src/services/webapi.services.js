import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API = axios.create({
  headers: { 'Bypass-Tunnel-Reminder': 'true' },
});

API.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@TOKEN_KEY');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
