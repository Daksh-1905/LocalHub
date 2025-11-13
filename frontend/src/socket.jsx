import { io } from 'socket.io-client';

// "undefined" means the URL will be computed from the window.location object
const URL = import.meta.env.VITE_NODE_ENV === 'production' ? undefined : `${import.meta.env.VITE_BACKEND_SERVER}`; // Replace with your server URL

export const socket = io(URL);