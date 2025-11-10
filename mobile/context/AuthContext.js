// context/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../config/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [userToken, setUserToken] = useState(null);
  const [userName, setUserName] = useState(null); // Para o "Olá, [nome]"

  // Função para decodificar o token e pegar o nome (simples para este exemplo)
  const decodeToken = (token) => {
    try {
      // Em uma aplicação real, você usaria uma biblioteca JWT para decodificar
      // Como o token JWT é uma string base64url separada por pontos, pegamos a segunda parte (payload)
      const payloadBase64 = token.split('.')[1];
      const decodedPayload = JSON.parse(atob(payloadBase64));
      return decodedPayload.nome; // O 'nome' deve vir do payload do token no seu back-end
    } catch (e) {
      console.error("Erro ao decodificar token:", e);
      return "Usuário";
    }
  };

  const login = async (email, senha) => {
    try {
      // Chama a rota de login do seu backend
      const response = await api.post('/login', { email, senha });
      const token = response.data.token;
      
      setUserToken(token);
      await AsyncStorage.setItem('userToken', token);
      
      // Armazena o nome para usar no "Olá, [nome]"
      const name = decodeToken(token);
      setUserName(name);
    } catch (e) {
      console.error("Erro no login:", e.response.data.message);
      throw e.response.data.message || 'Falha ao conectar';
    }
  };

  const logout = () => {
    setUserToken(null);
    setUserName(null);
    AsyncStorage.removeItem('userToken');
  };

  const isLoggedIn = async () => {
    try {
      let token = await AsyncStorage.getItem('userToken');
      if (token) {
        // Se houver token, tente extrair o nome e validar
        const name = decodeToken(token);
        setUserToken(token);
        setUserName(name);
      }
      setIsLoading(false);
    } catch (e) {
      console.log('isLoggedIn error', e);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    isLoggedIn();
  }, []);

  return (
    <AuthContext.Provider value={{ login, logout, userToken, isLoading, userName, decodeToken }}>
      {children}
    </AuthContext.Provider>
  );
};