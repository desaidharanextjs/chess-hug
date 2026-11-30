import toast from "react-hot-toast";

export const getToken = (showToast = true) => {
  if (typeof window === "undefined") return null;

  let token = localStorage.getItem("token");

  // Clean quotes if needed
  if (token?.startsWith('"') && token?.endsWith('"')) {
    token = token.slice(1, -1);
  }

  if (!token || token === 'null' || token.trim() === '') {
    if (showToast) {
      toast.error("Authentication token is missing or invalid. Please log in again.");
    }
    return null;
  }

  return token;
};
