// API configuration and utility functions
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5005/api";

export const apiCall = async (endpoint, options = {}) => {
  const url = `${API_URL}${endpoint}`;
  const defaultOptions = {
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", // Include cookies for JWT
  };

  try {
    const response = await fetch(url, { ...defaultOptions, ...options });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "An error occurred");
    }

    return data;
  } catch (error) {
    console.error("API Error:", error.message);
    throw error;
  }
};

// Authentication API calls
export const authAPI = {
  register: (name, email, password) =>
    apiCall("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),

  login: (email, password) =>
    apiCall("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  logout: () =>
    apiCall("/auth/logout", {
      method: "POST",
    }),

  getProfile: () => apiCall("/auth/profile"),
  deposit: (amount) => apiCall("/auth/deposit", {
    method: "POST",
    body: JSON.stringify({ amount }),
  }),
  withdraw: (amount) => apiCall("/auth/withdraw", {
    method: "POST",
    body: JSON.stringify({ amount }),
  }),
};

// Cryptocurrency API calls
export const cryptoAPI = {
  getAllCryptos: () => apiCall("/crypto"),

  getTopGainers: () => apiCall("/crypto/gainers"),

  getNewListings: () => apiCall("/crypto/new"),

  getCryptoById: (id) => apiCall(`/crypto/${id}`),

  addCrypto: (name, symbol, price, image, change24h = 0) =>
    apiCall("/crypto", {
      method: "POST",
      body: JSON.stringify({ name, symbol, price, image, change24h }),
    }),

  updateCrypto: (id, data) =>
    apiCall(`/crypto/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  deleteCrypto: (id) =>
    apiCall(`/crypto/${id}`, {
      method: "DELETE",
    }),
};

// Token management
export const tokenAPI = {
  getToken: () => localStorage.getItem("nexuscoin_token"),

  setToken: (token) => localStorage.setItem("nexuscoin_token", token),

  removeToken: () => localStorage.removeItem("nexuscoin_token"),

  isAuthenticated: () => !!localStorage.getItem("nexuscoin_token"),
};
