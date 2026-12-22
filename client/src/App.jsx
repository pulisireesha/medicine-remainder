
const API_URL = "https://medicine-remainder-backend-6e20.onrender.com";

const TOKEN_KEY = "token";

// Get authentication token
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

// Save authentication token
export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

// Remove authentication token
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

// Common API request function
export const apiRequest = async (endpoint, options = {}) => {
  try {
    const token = getToken();

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  } catch (error) {
    console.error("API Error:", error.message);
    throw error;
  }
};

// GET request
export const apiGet = (endpoint) => {
  return apiRequest(endpoint, {
    method: "GET",
  });
};

// POST request
export const apiPost = (endpoint, body) => {
  return apiRequest(endpoint, {
    method: "POST",
    body: JSON.stringify(body),
  });
};

// PUT request
export const apiPut = (endpoint, body) => {
  return apiRequest(endpoint, {
    method: "PUT",
    body: JSON.stringify(body),
  });
};

// DELETE request
export const apiDelete = (endpoint) => {
  return apiRequest(endpoint, {
    method: "DELETE",
  });
};

export default API_URL;
