import client from './client';

export const login = (email: string, password: string) =>
  client.post('/auth/login', { email, password });

export const register = (data: object) =>
  client.post('/auth/register', data);
