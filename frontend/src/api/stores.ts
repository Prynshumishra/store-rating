import client from './client';

export const getStores = (params?: object) => client.get('/stores', { params });
export const createStore = (data: object) => client.post('/stores', data);
