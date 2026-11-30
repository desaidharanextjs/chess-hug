import axios from "axios";
 
const getLanguage = () => {
  if (typeof window !== "undefined") {
    return JSON.parse(window.localStorage.getItem("lang")) || "en";
  }
  return "en";
};
 
const BASE_URL = "https://admin.chesshug.com/api";
 
// ✅ COMMON CONFIG
const commonConfig = {
  baseURL: BASE_URL,
  withCredentials: true,   // 🔥 MOST IMPORTANT FIX
  headers: {
    "Accept-Language": getLanguage(),
  },
};
 
// ✅ INSTANCES
export const GetUrl = axios.create({
  ...commonConfig,
  method: "GET",
});
 
export const PostUrl = axios.create({
  ...commonConfig,
  method: "POST",
});
 
export const PutUrl = axios.create({
  ...commonConfig,
  method: "PUT",
});
 
export const DeleteUrl = axios.create({
  ...commonConfig,
  method: "DELETE",
});