import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const getUtilisateurs = (params) => API.get('/utilisateurs', { params });
export const getUtilisateur = (id) => API.get(`/utilisateurs/${id}`);
export const createUtilisateur = (data) => API.post('/utilisateurs', data);
export const updateUtilisateur = (id, data) => API.put(`/utilisateurs/${id}`, data);
export const deleteUtilisateur = (id) => API.delete(`/utilisateurs/${id}`);
export const getStats = () => API.get('/stats');
