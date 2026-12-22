import { getLocalStorage, removeLocalStorage } from '@/utils/storage';
import { ApiClientError, attachErrorInterceptor, createBaseClient } from './client';
import { STORAGE_KEYS } from '@/constants/storage.constants';

const sessionClient = createBaseClient();

sessionClient.interceptors.request.use((config) => {
  const sessionToken = getLocalStorage(STORAGE_KEYS.SESSION_TOKEN, '').trim();

  if (!sessionToken) {
    return Promise.reject(
      new ApiClientError({
        status: 401,
        code: 'UNAUTHORIZED',
        message: 'Chưa có phiên bàn. Vui lòng quét lại mã QR.',
      }),
    );
  }

  config.headers.set('X-Session-Token', sessionToken);

  return config;
});

attachErrorInterceptor(sessionClient, () => {
  removeLocalStorage(STORAGE_KEYS.SESSION_TOKEN);
});

export default sessionClient;
