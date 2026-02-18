import axios from 'axios';
import Config from "react-native-config";
console.log(Config)
console.log(Config.BACKEND_URL)

const axiosInstance=axios.create({
    baseURL:Config.BACKEND_URL || 'https://socialapi-three.vercel.app',
    withCredentials:true
});

export default axiosInstance;