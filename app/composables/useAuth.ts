import { authUser } from "../models/authUser";
export const useAuth = () => {
  const { $api } = useNuxtApp();

  const user = useState<authUser>("user", authUser.createDefaultUser );

  const isAuthInitialized = useState("isAuthInitialized", () => false); 

  const accessToken=useState("accessToken", () => "");

  const isLogged = useState("isLogged", () => false)

  const login = async (data: { username: string, password: string }):Promise<string|null> => {
    const res = await $api.post("/auth/login", data);
    if (res.status < 400) {
      isLogged.value = true;
      useCookie("refreshToken").value  = res.data.refreshToken;
      res.data.refreshToken = null;
      user.value = res.data;
    }
    else {
      return res.data.message;
    }
      return null;
  };
  const updateRefreshToken = async () => {
   const oldRefreshToken = useCookie("refreshToken").value;
    if (oldRefreshToken != null && oldRefreshToken.length > 0) {
      const res = await $api.post("/auth/refresh", { refreshToken: oldRefreshToken, expiresInMins: 1 });
      if (res.status <400) {
        accessToken.value = res.data.accessToken;
        useCookie("refreshToken").value = res.data.refreshToken;
        console.log("Token refreshed successfully.");
        return true;
      } 
    }
    return false;
  }
  const loadUser = async () => {
    
    if (await updateRefreshToken()) {
      const res = await $api.get("/auth/me")
      if (res.status < 400) {
        isLogged.value = true;
        user.value = res.data;
      }
    }
  }
  const logout = async () => {
    isLogged.value=false;
    accessToken.value="";
    user.value=authUser.createDefaultUser();
    useCookie("refreshToken").value=null;
    console.log("Logging out user...");
  }
  const testTokenRefreshMechanism = async () => {
    const res = await $api.get("/auth/me")
  }

  return {
     user,
     login,
      isLogged,
      updateRefreshToken,
      loadUser,
      logout,
      accessToken,
      isAuthInitialized,
      testTokenRefreshMechanism
   };
};
