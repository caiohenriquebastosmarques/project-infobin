import axios from 'axios';

// URL base do seu backend, conforme configurado no server.js (ex: http://localhost:3000)
const API_BASE_URL = 'http://localhost:3000/api/admin'; 

// Função para criar uma instância do Axios com o token de autenticação
const createAuthClient = () => {
    const token = localStorage.getItem('adminToken');

    return axios.create({
        baseURL: API_BASE_URL,
        headers: {
            // O backend espera o formato "Bearer TOKEN"
            Authorization: `Bearer ${token}`
        }
    });
};

export default createAuthClient;