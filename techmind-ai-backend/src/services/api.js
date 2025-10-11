// src/services/api.js
const API_BASE_URL = "https://techmind-ai.vercel.app"; // your backend URL

// Simple GET request example
export const fetchMessage = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/`);
    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }
    return await response.json();
  } catch (error) {
    console.error("API Error:", error);
    return { message: "⚠️ Unable to connect to backend" };
  }
};
