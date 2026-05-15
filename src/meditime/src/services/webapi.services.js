import axios from 'axios';
const API = axios.create({
  headers: { 'Bypass-Tunnel-Reminder': 'true' },
});
export default API;
