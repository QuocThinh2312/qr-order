import type { AxiosResponse } from 'axios';
import axiosClient from './client';
import type { ApiResponse } from '@/types/api.types';

const menuApi = {
  async getAll<T>() {
    const res: AxiosResponse<ApiResponse<T>> = await axiosClient.get('/public/menu-items');
    return res.data.data;
  },
  async getById<T>(id: string) {
    const res: AxiosResponse<ApiResponse<T>> = await axiosClient.get(`/public/menu-items/${id}`);
    return res.data.data;
  },
};

export default menuApi;
