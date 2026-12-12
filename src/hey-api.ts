import axios from "axios";
import type { CreateClientConfig } from "./_api/client.gen.js";
import {
  getAccessToken,
  markUnauthorized,
  notifyUnauthorized,
} from "./auth/session";
import { BACKEND_URL } from "./environment";

export const createClientConfig: CreateClientConfig = (config) => {
  const axiosInstance = axios.create({
    baseURL: BACKEND_URL,
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      ...config?.headers,
    },
  });

  axiosInstance.interceptors.request.use((request) => {
    const token = getAccessToken();
    if (token) {
      request.headers.set("Authorization", `Bearer ${token}`);
    }
    return request;
  });

  // Unwrap `response.data` directly on every 2xx response
  axiosInstance.interceptors.response.use(
    (response) => response.data,
    (error) => {
      if (error?.response?.status === 401) {
        notifyUnauthorized();
        markUnauthorized(error);
      }
      return Promise.reject(error);
    },
  );

  return {
    ...config,
    axios: axiosInstance,
    throwOnError: true,
  };
};
