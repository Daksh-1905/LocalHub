import { io } from "socket.io-client";

const URL = import.meta.env.PROD
  ? import.meta.env.VITE_BACKEND_SERVER
  : import.meta.env.VITE_BACKEND_SERVER_LOCAL;

export const socket = io(URL, {
  transports: ["websocket"],
  withCredentials: true,
});
