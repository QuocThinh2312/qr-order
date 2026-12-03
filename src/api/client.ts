import axios from 'axios';
import { ENV } from '@/configs/env';

const axiosClient = axios.create({
  baseURL: ENV.SERVER_API,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosClient;
