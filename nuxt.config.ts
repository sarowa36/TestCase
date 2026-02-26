// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devServer:{
    https: {
      key: './localhost-key.pem',
      cert: './localhost-cert.pem'
    },
  },
  devtools: { enabled: true },
   runtimeConfig: {
    public: {
      apiBase: 'https://dummyjson.com'
    }
  },
  build:{
    transpile:["vuetify"]
  },
})
