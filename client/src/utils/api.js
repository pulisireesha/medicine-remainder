
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "https://medicine-remainder-backend-6e20.onrender.com/api";

// Get authentication token
export const getToken = () => {
  return localStorage.getItem("token");
};

// Get logged-in user
export const getUser = () => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error("Unable to read user:", error);
    return null;
  }
};

// Save login session
export const saveSession = (token, user) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
};

// Clear login session
export const clearSession = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// Common API request
export const apiRequest = async (endpoint, options = {}) => {
  try {
    const token = getToken();

    const headers = {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    // Make sure endpoint starts with /
    const formattedEndpoint = endpoint.startsWith("/")
      ? endpoint
      : `/${endpoint}`;

    const response = await fetch(
      `${API_BASE_URL}${formattedEndpoint}`,
      {
        ...options,
        headers,
      }
    );

    const data = await response.json().catch(() => ({}));

    if (
      response.status === 401 &&
      token &&
      !formattedEndpoint.startsWith("/auth/")
    ) {
      clearSession();
      window.location.href = "/login";
      throw new Error("Session expired. Please log in again.");
    }

    if (!response.ok) {
      throw new Error(
        data.message || `Request failed with status ${response.status}`
      );
    }

    return data;
  } catch (error) {
    console.error("API Request Error:", error);
    throw error;
  }
};
