import api from '@/lib/api';

export const getDashboardStats = () =>
  api.get('/admin/dashboard').then((r) => r.data);

export const getCustomers = () =>
  api.get('/admin/customers').then((r) => r.data);

export const getRiders = () =>
  api.get('/admin/riders').then((r) => r.data);

export const uploadImage = (file) => {
  const formData = new FormData();
  formData.append('image', file);
  return api
    .post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    .then((r) => r.data);
};
