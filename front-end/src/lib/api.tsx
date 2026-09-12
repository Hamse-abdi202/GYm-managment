import { useLoginStore } from "@/store/login"; 
import axios, { AxiosError } from "axios"; 

export const Api = axios.create({ 
  baseURL: "http://localhost:9090/Api", 
}); 

export const DEFAULT_ERROR_MSG = "Something went wrong. Please try again"; 

// 1. Request Interceptor: Halkan ayaa hadda khaldan oo Token-ka ku daraya Request-ka
Api.interceptors.request.use((config) => { 
  // Waa in higaaddu noqotaa Accesstoken (sida Store-kaaga ugu qoran)
  const accessToken = useLoginStore.getState().Accesstoken; 
  
  if (accessToken) { 
    config.headers.Authorization = `Bearer ${accessToken}`; 
  } 
  return config; 
}); 

// 2. Response Interceptor: Wuxuu ka hortagayaa loop-ka haddii token-ku dhaco
Api.interceptors.response.use( 
  (response) => response, 
  async (error: AxiosError) => { 
    const originalRequest = error.config as typeof error.config & { _retry?: boolean; }; 

    if (error.response?.status !== 401) { 
      return Promise.reject(error); 
    } 

    // Haddii 401 uu ka yimid refresh token-ka laftiisa, logout garee qofka
    if (originalRequest?.url?.includes("/user/refreshtoken")) { 
      useLoginStore.setState({ Accesstoken: "", Refeshtoken: "", user: null });
      return Promise.reject(error); 
    } 

    if (originalRequest?._retry) { 
      useLoginStore.setState({ Accesstoken: "", Refeshtoken: "", user: null });
      return Promise.reject(error); 
    } 

    originalRequest._retry = true; 

    try { 
      const refreshToken = useLoginStore.getState().Refeshtoken; 

      if (!refreshToken) { 
        useLoginStore.setState({ Accesstoken: "", Refeshtoken: "", user: null });
        return Promise.reject(error); 
      } 

      const refreshResponse = await Api.post( 
        "/user/refreshtoken", 
        {}, 
        { 
          headers: { 
            Authorization: `Bearer ${refreshToken}`, 
          }, 
        } 
      ); 

      // Ka eeg backend-ka qaabka uu u soo celiyo xogta
      const newAccessToken = refreshResponse.data?.data?.accessToken || refreshResponse.data?.data?.Accesstoken || refreshResponse.data?.access_token; 
      const newRefreshToken = refreshResponse.data?.data?.refreshToken || refreshResponse.data?.data?.Refeshtoken || refreshResponse.data?.refresh_token; 

      if (!newAccessToken) { 
        useLoginStore.setState({ Accesstoken: "", Refeshtoken: "", user: null });
        return Promise.reject(error); 
      } 

      useLoginStore.setState({ 
        Accesstoken: newAccessToken, 
        ...(newRefreshToken ? { Refeshtoken: newRefreshToken } : {}), 
      }); 

      if (originalRequest.headers) { 
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`; 
      } 
      return Api(originalRequest); 

    } catch (refreshError) { 
      useLoginStore.setState({ Accesstoken: "", Refeshtoken: "", user: null });
      return Promise.reject(refreshError); 
    } 
  } 
);
