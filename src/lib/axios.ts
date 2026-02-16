import axios from "axios";

export const api = axios.create({
    baseURL: import.meta.env.EXPO_PUBLIC_API_URL,
    withCredentials: false,
    headers: {
        'Content-Type': 'application/json',
    },
});


// api.interceptors.request.use(
//   async (config) => {
//     const token = await getAccessToken();  
//     if (token) {
//       config.headers['Authorization'] = `Bearer ${token}`;  
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// api.interceptors.response.use(
//   (response) => response,  
//   async (error) => {
//     const originalRequest = error.config;
    
//     if (error.response.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;

//       const refreshToken = await getRefreshToken();

//       if (refreshToken) {
//         try {
//           const newAccessToken = await refreshAccessToken(refreshToken);

//           if (newAccessToken) {
//             await saveToken(newAccessToken);

//             originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
//             return api(originalRequest);
//           }
//         } catch (refreshError) {
//           console.error('Refresh token failed:', refreshError);
//         }
//       }
//     }
//     return Promise.reject(error);
//   }
// );
