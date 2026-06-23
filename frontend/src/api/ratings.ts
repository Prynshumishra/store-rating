import client from './client';

export const submitRating = (data: object) => client.post('/ratings', data);
export const updateRating = (id: string, data: object) => client.patch(`/ratings/${id}`, data);
