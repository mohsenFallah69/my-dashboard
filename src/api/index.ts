import axios from 'axios';
import type { AxiosInstance } from "axios";


const api: AxiosInstance = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
    timeout: 5000,
    headers: {
        Accept: "application/json, text/plain, */*",
    },
});


export default api