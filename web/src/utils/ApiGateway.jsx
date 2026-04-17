import axios from "axios";
export const API_BASE_URL = `http://localhost:8050/api/v1/en/`;
export const API_BASE_URL_EN = `http://localhost:8050/api/v1/en/`;

// export const network = "http://localhost:8050/api/v1/en/";


//Create an axios instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

const controllers = new Map();

apiClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem("_UPLFMMATRIX");
    // Only add authorization header if token exists
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Cancel any previous request to the same endpoint
    if(config.url && controllers.has(config.url)){
      controllers.get(config.url)?.abort();
    }
    // Create a new AbortController and attach signal to request
    const controller = new AbortController();
    config.signal = controller.signal;
    if(config.url) controllers.set(config.url, controller);
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => {
    //remove complete requirest from map
    if(response.config.url){
      controllers.delete(response.config.url);
    }
    return response;
  },
  (error) => {
    //handle unauthorized access
    if(error.response?.status === 401){
      console.log(error);
     // localStorage.clear();
      // const redirectPath = encodeURIComponent(window.location.pathname);
      // window.location.href = /auth-login?redirect=${redirectPath}; 
    }
    console.log(error, "from interceptor");
    
    if (error.response?.data?.error){
      const errorMessage = error?.response?.data?.error?.[0]?.message;

      return Promise.reject(errorMessage);
    }
    if(axios.isCancel(error)){
    return Promise.resolve({ canceled: true });
    }

    //Formate error message
    const errorMessage = error.response?.data?.message ||
     error.message ||
     "An unexpected error occurred";
    return Promise.reject(errorMessage);
  }
)