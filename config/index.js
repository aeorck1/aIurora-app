/**
 * App Configuration
 *
 * Centralized configuration for backend URL and other app settings
 *
 * HOW TO CHANGE BACKEND URL:
 * 1. Edit .env.local and set EXPO_PUBLIC_BACKEND_URL to your backend URL
 *    Example: EXPO_PUBLIC_BACKEND_URL=http://192.168.1.100:8000
 *
 * 2. OR update the fallback URL below if not using environment variables
 *
 * For Expo, environment variables must start with EXPO_PUBLIC_
 */

const API_BASE_URL =
  "https://aiurora-backend-production.up.railway.app";

export const config = {
  API_BASE_URL,
  API_ENDPOINTS: {
    CREATE_USER: `${API_BASE_URL}/api/users`,
    CHAT_HISTORY: (userId) => `${API_BASE_URL}/api/chat/${userId}`,
    SEND_MESSAGE: `${API_BASE_URL}/api/chat`,
  },
};

export default config;
