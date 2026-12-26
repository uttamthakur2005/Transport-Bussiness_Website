import { renderToString } from 'react-dom/server';
import App from './App.jsx';
export { biz, title, description } from './config.js';
export const render = () => renderToString(<App />);
