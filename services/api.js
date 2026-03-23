
import { config } from "../config";

/**
 * Fetch chat history for a user
 * @param {string} userId
 * @returns {Promise<Array>}
 */
export const fetchChatHistory = async (userId) => {
  try {
    const response = await fetch(config.API_ENDPOINTS.CHAT_HISTORY(userId), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Failed to fetch chat history`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("API Error (fetchChatHistory):", error);
    throw error;
  }
};

/**
 * Send a message to the AI
 * @param {string} userId
 * @param {string} message
 * @returns {Promise<{reply: string}>}
 */
export const sendMessage = async (userId, message) => {
  try {
    const response = await fetch(config.API_ENDPOINTS.SEND_MESSAGE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: userId,
        message: message,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Failed to send message`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error (sendMessage):", error);
    throw error;
  }
};

export default {
  fetchChatHistory,
  sendMessage,
};
