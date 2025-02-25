// api.js
import axios from 'axios';

// Configuration de l'URL de base de votre backend
const baseURL = 'http://localhost:8000'; // Mettez l'URL de votre backend ici

// Création d'une instance Axios configurée
const instance = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json'
        // Vous pouvez ajouter d'autres en-têtes ici si nécessaire
    }
});

// Fonction pour effectuer un appel GET
export const get = async (url) => {
    try {
        const response = await instance.get(url);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

// Fonction pour effectuer un appel POST
export const post = async (url, data) => {
    try {
        const response = await instance.post(url, data);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

// Fonction pour effectuer un appel PUT
export const put = async (url, data) => {
    try {
        const response = await instance.put(url, data);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

// Fonction pour effectuer un appel DELETE
export const remove = async (url) => {
    try {
        const response = await instance.delete(url);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export default instance;
