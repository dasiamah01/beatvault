import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 10000,
});

export const getSamples = async (params = {}) => {
  const { data } = await api.get("/samples", { params });
  return data;
};

export const createSample = async (payload) => {
  const { data } = await api.post("/samples", payload);
  return data;
};

export const getSampleById = async (id) => {
  const { data } = await api.get(`/samples/${id}`);
  return data;
};

export const updateSample = async (id, payload) => {
  const { data } = await api.put(`/samples/${id}`, payload);
  return data;
};

export const deleteSample = async (id) => {
  const { data } = await api.delete(`/samples/${id}`);
  return data;
};
