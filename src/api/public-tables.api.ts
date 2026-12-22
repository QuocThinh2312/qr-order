import publicClient from './public-client';
import type { ApiSuccessResponse } from '@/types/api.types';

const publicTables = {
  async get<T>(qrToken: string) {
    const res = await publicClient.get<ApiSuccessResponse<T>>(`/public/tables/resolve/${qrToken}`);
    return res.data.data;
  },
};

export default publicTables;
