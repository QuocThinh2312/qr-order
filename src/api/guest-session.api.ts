import publicClient from './public-client';
import type { ApiSuccessResponse } from '@/types/api.types';

const guestSessionApi = {
  async createSession<T>(qrToken: string, guestCount: number) {
    const res = await publicClient.post<ApiSuccessResponse<T>>('/public/sessions', { qrToken, guestCount });
    return res.data.data;
  },
};

export default guestSessionApi;
