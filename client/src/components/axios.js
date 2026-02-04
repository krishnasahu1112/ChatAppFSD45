import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api", // Your backend port
  withCredentials: true, // Crucial for sending/receiving cookies
});