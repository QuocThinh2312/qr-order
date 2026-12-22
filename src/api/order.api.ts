import sessionClient from './session-client';
import type { ApiSuccessResponse } from '@/types/api.types';
import type { CartItems } from '@/types/cart.types';

const orderApi = {
  async submit<T>(data: CartItems) {
    const res = await sessionClient.post<ApiSuccessResponse<T>>('/public/orders', data);
    return res.data.data;
  },
};

export default orderApi;
