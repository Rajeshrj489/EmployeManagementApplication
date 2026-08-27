import axios from "axios";

const API_URL = "http://localhost:8080/api/projects";

const getHeaders = () => {

  const token = localStorage.getItem("token");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

};


// GET ALL PROJECTS
export const getProjects = async () => {

  const response = await axios.get(
    API_URL,
    getHeaders()
  );

  return response.data;
};


// ADD PROJECT
export const addProject = async (project) => {

  const response = await axios.post(
    API_URL,
    project,
    getHeaders()
  );

  return response.data;
};


// UPDATE PROJECT
export const updateProject = async (id, project) => {

  const response = await axios.put(
    `${API_URL}/${id}`,
    project,
    getHeaders()
  );

  return response.data;
};


// DELETE PROJECT
export const deleteProject = async (id) => {

  await axios.delete(
    `${API_URL}/${id}`,
    getHeaders()
  );
};