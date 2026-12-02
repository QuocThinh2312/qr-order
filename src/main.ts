import './style.css';
import { initRouter } from './router/index';

const root = document.querySelector<HTMLDivElement>('#app');

if (!root) {
  throw new Error('Root element #app not found!');
}

initRouter(root);
