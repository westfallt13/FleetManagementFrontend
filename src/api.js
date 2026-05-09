import axios from 'axios';

// Replace string with your EC2 instance IP or domain
const API_BASE_URL = 'http://54.227.77.43:5000/';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
