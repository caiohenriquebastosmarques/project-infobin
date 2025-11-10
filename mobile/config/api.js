// config/api.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// IMPORTANTE: Use o IP da sua máquina (não localhost) se estiver testando no emulador/celular.
// Exemplo: 'http://192.168.1.10:3000/api/usuarios'
const API_BASE_URL = 'http://localhost:3000/api/usuarios';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Interceptor para adicionar o token JWT em TODAS as requisições protegidas
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      // Adiciona o token no formato "Bearer TOKEN"
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;