import axios, {
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

const http = axios.create({
  baseURL: "http://js-post-api.herokuapp.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// THÊM: Sử dụng http.interceptors thay vì axios.interceptors
http.interceptors.request.use(
  function (config: InternalAxiosRequestConfig) {
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

http.interceptors.response.use(
  function onFulfilled(response: AxiosResponse) {
    // SỬA: Chỉ trả về response.data để các service nhận dữ liệu sạch
    return response.data;
  },
  function onRejected(error) {
    return Promise.reject(error);
  },
);

export default http;
