export default defineNuxtRouteMiddleware(async (to, from) => {
  
 if (import.meta.client && !useAuth().isAuthInitialized.value) {
    useAuth().isAuthInitialized.value=true;
    await useAuth().loadUser()
  }

})