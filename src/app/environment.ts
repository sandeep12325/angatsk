export const environment = {
  production: window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1',
  apiUrl: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api'
    : 'https://school-lovat-six.vercel.app/api'
};