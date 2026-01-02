// src/network/axiosConfig.js
import axios from "axios";
import base_url from "../config";

const client = axios.create({ baseURL: base_url, timeout: 20000 });

client.interceptors.request.use(req => {
  console.log("[API REQUEST] ", req.method?.toUpperCase(), req.url, "HEADERS:", req.headers, "DATA:", req.data);
  return req;
}, err => {
  console.log("[API REQ ERROR]", err);
  return Promise.reject(err);
});

client.interceptors.response.use(res => {
  console.log("[API RESPONSE] ", res.config.url, "STATUS:", res.status, "DATA:", res.data);
  return res;
}, err => {
  console.log("[API ERROR]", err.config?.url, "MSG:", err.message, "RESPONSE:", err.response?.data);
  return Promise.reject(err);
});

export default client;
