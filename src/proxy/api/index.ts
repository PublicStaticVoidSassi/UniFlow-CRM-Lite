import axios from "axios";

export const api = axios.create({
  baseURL: "https://192.168.238.37:44308", //TODO
  headers: {
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});
