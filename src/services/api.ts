import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL
})

api.interceptors.request.use(
    (config)=>{
        const accessToken = localStorage.getItem('access_token')
        if (accessToken) {
            config.headers.Authorization = 'Bearer ' + accessToken
        }
        // console.log(config);
        return config
    }, 
    (error)=>{
        console.log(error);
    }
)

async function refreshToken() {
    const refresh = localStorage.getItem('refresh_token')
    try {
        const response = await api.post('/auth/login/refresh', {
            refresh: refresh
        })
        const data = response.data
        localStorage.setItem('access_token', data.access)
        localStorage.setItem('refresh_token', data.refresh)
        return data.access
    } catch (error) {
        localStorage.removeItem('refresh_token')
        localStorage.removeItem('access_token')
    }
}

api.interceptors.response.use((response)=> response, async (error)=>{
    const config = error.config;
    const refresh = localStorage.getItem('refresh_token')
    if (error.status == 401 && refresh) {
        const accessToken = await refreshToken();
        api.defaults.headers.common.Authorization = 'Bearer ' + accessToken;
        return api(config)
    } else {
        return Promise.reject(error)
    }
})

export default api