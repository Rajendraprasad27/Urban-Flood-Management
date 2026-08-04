import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Fetch live prediction data from the Flask backend.
 * Returns: { status, city, temperature, humidity, rainfall, prediction, water_level, blockage }
 */
export async function fetchLiveData() {
  try {
    const response = await API.get("/live-predict");
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}

/**
 * Fetch ward-wise weather and flood data.
 */
export async function fetchWardsData() {
  try {
    const response = await API.get("/api/wards");
    return response.data;
  } catch (error) {
    console.error("Wards API Error:", error);
    throw error;
  }
}

/**
 * Fetch top 5 high-risk wards.
 */
export async function fetchTopRisks() {
  try {
    const response = await API.get("/api/top-risks");
    return response.data;
  } catch (error) {
    console.error("Top Risks API Error:", error);
    throw error;
  }
}

/**
 * Fetch dynamic emergency alerts.
 */
export async function fetchAlerts() {
  try {
    const response = await API.get("/api/alerts");
    return response.data;
  } catch (error) {
    console.error("Alerts API Error:", error);
    return [];
  }
}

export default API;
