import publicClient from './public-client';
import type { ApiSuccessResponse } from '@/types/api.types';

const menuApi = {
  async getAll<T>() {
    const res = await publicClient.get<ApiSuccessResponse<T>>('/public/menu-items');
    return res.data.data;
  },
  async getById<T>(id: string) {
    const res = await publicClient.get<ApiSuccessResponse<T>>(`/public/menu-items/${id}`);
    return res.data.data;
  },
};

export default menuApi;
