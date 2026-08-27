import axios from "axios";

const API_URL = "http://localhost:8080/api/employes";

export const createEmploye = (employe) => {
  return axios.post(API_URL, employe);
};

export const getAllEmployes = () => {
  return axios.get(API_URL);
};

export const getEmployeById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

export const updateEmploye = (id, employe) => {
  return axios.put(`${API_URL}/${id}`, employe);
};

export const deleteEmploye = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};