import axios from 'axios';

export const directus = axios.create({
  baseURL: "https://directus-latest-xd3s.onrender.com/",
  headers: {
    Authorization: "Bearer LTw_a6r_S-kvlazUlY6v2Kc29OZPUTyH",
    "Content-Type": "application/json"
  }
});