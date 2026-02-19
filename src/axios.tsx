import axios from 'axios';
import Config from "react-native-config";

const axiosInstance=axios.create({
    baseURL:Config.BACKEND_URL || 'https://socialapi-three.vercel.app',
    withCredentials:true
});

export default axiosInstance;