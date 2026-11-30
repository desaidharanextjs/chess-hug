import axios from "axios";

const instance = axios.create({
  baseURL: "https://admin.chesshug.com/api",
});

// ✅ Request interceptor (token auto attach)
instance.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    let token = localStorage.getItem("token");

    if (token?.startsWith('"') && token?.endsWith('"')) {
      token = token.slice(1, -1);
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export default instance;