import { attachErrorInterceptor, createBaseClient } from './client';

const publicClient = createBaseClient();
attachErrorInterceptor(publicClient);

export default publicClient;
