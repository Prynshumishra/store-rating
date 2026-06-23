import client from './client';

export const getAdminDashboard = () => client.get('/dashboard/admin');
export const getOwnerDashboard = () => client.get('/dashboard/store-owner');
export const getOwnerStats = (ownerId: string) => client.get(`/dashboard/store-owner/${ownerId}`);
