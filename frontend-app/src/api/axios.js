import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001" // იგივე JSON-server / Local API
});

export default api;
