import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_URL;

//Obtener el token desde localStorage para enviarlo al backend
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
};

export const getAllUsers = ()=>(axios.get(`${BASE_URL}/usuarios/getAllUsers`, getAuthHeaders() ))
export const updateUser = (id, usuario)=>(axios.put(`${BASE_URL}/usuarios/${id}`, usuario, getAuthHeaders()))
export const deleteUser = (id)=>(axios.delete(`${BASE_URL}/usuarios/${id}`, getAuthHeaders()))