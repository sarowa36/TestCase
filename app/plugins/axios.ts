import axios from 'axios'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  const api = axios.create({
    baseURL: config.public.apiBase,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json'
    },
    validateStatus: (status) => {
      //login başarısız olduğunda 400 dönüyor fakat bu durumu kullanıcıya belirtmemiz gerekiyor.
      return status <= 400;
    }
  })

  api.interceptors.request.use((config) => {
    const token = useAuth().accessToken.value;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })
  api.interceptors.response.use(
    res => res,
    async error => {
      const originalRequest = error.config

      if (error.response?.status === 401 && !useState("_requestRetry").value) {
        
        useState("_requestRetry").value = true; 
        const auth = useAuth()
        const refreshed = await auth.updateRefreshToken()
        useState("_requestRetry").value = false; 
        if (refreshed) {
          return api(originalRequest)
        } else {
          await auth.logout()
          console.error("Your session has expired. Please log in again.");
          return Promise.resolve({ status: 403 })
        }
      }
      if(error.response?.status === 403){
        if(!useState("_requestRetry").value)
        {
         await useAuth().logout()
          console.error("Your session has expired. Please log in again.");
        }
      return Promise.resolve({ status: 403 })
      }

      console.error('API Error:', error)
      return Promise.reject(error)
    }
  )

  return {
    provide: {
      api
    }
  }
})