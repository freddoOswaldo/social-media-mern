import { BACKEND_URL } from "config";
import axios from "axios";

const axiosInstance = axios.create({
  
  baseURL: BACKEND_URL,
});

export const postWithToken = (uri, requestBody, token) => {
  const headers = {
    Authorization: `Bearer ${token}`,
  };
  return axiosInstance.post(uri, requestBody, {
    headers: headers,
  });
};

export const getWithToken = (uri, _params = {}, token) => {
  const headers = {
    Authorization: `Bearer ${token}`,
  };
  return axiosInstance.get(uri, {
    headers: headers,
  });
};

export const patchWithToken = (uri, params = {}, token) => {
  const headers = {
    Authorization: `Bearer ${token}`,
  };
  return axiosInstance.patch(uri, params, {
    headers: headers,
  });
};

export default axiosInstance;
