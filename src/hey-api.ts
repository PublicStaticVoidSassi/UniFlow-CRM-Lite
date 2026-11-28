// import https from 'node:https';
import axios from "axios";
import type { CreateClientConfig } from "./_api/client.gen.js";
import { BACKEND_URL } from "./environment";
const IDENTITY_COOKIE =
  "CfDJ8EdC_TZD51dPqIDJXxzEJBwwVgNw00tFW79L6ZEPbDM4J8gYRk2Gqk8VRFG_BiQZtEpNSynzNFksb3MzkO9XhYUjGdjtVcoLuLxZXFDrAuhm5B1i-hCtCT_qhIsf4UGJjjvoC6HXkDzTnClNXzOLaIv6a8kmvJgPeQ8zAZmlfkdwgcYXUc3FdYxjm9bCd82xBJgNqlizGVQmxkjlRZtjRsL66E8n3s1kSXwQcPUScC_H8whFaMY-L-qg1EJkn3mftKaaA0_jDOKghk8g_XKA3dvPTcamKz25ag_qfDv405WdaazVNqABRt6rfIZPXdv2gBtRskpx2pTRRUVSsh6eKLyiqHgxrWEpalLYYclhsdiQIzvpPKwwcrTwCZidoMBQQCNNdk8utKuP9nE88dCO4FeXFUCAUWOnTXxJ12_BixlGxcFhIwbyD-16vOHqZr5_yrrady9fifwPuskQPBZqqFTtf1Yc0iHBUmsZ5wKvp0CM8XlpF1Q3P0PtagBfpq_tWZpoXMza8dTXITvwE0eAmD-kD4EsnC04LA9zXmVVW3FFwBiUBOc3VeLn5-eDUeQjBl0o-Pl_Cu3ubZ4qKXaC0cq60B1j4yofogo_mmr40Ez1dDBvQYp4aVstkBsXsvs77Stb8WEAl5q1BqA0tkibzL5I7VtNBBNlABGkVmaZiIiX1MXTEotFQz2Zy43vV2tcb-x2uyjHdMJ6m7i5gA3nGR96euKQsuwd00aNXiUWboRONMF8MojUTIhrkjSuFxVjJhUUAUEyMLZKRPOPHJ3Qtu4";

export const createClientConfig: CreateClientConfig = (config) => {
  const axiosInstance = axios.create({
    baseURL: BACKEND_URL,
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      Cookie: `.AspNetCore.Identity.Application=${IDENTITY_COOKIE}`,
      ...config?.headers,
    },
  });

  // Unwrap `response.data` directly on every 2xx response
  axiosInstance.interceptors.response.use(async (response) => {
    return await response.data;
  });

  return {
    ...config,
    axios: axiosInstance,
    throwOnError: true,
  };
};
