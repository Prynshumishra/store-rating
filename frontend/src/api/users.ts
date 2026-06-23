import client from './client';

export const getUsers = (params?: object) => client.get('/users', { params });
export const getUser = (id: string) => client.get(`/users/${id}`);
export const createUser = (data: object) => client.post('/users', data);
export const changePassword = (data: object) => client.patch('/users/me/password', data);
export const getMe = () => client.get('/users/me');
