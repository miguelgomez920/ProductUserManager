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

export const getAllProducts = () => axios.get(`${BASE_URL}/productos/getAllProducts`, getAuthHeaders())
export const createProduct = (producto) => axios.post(`${BASE_URL}/productos/createProduct`, producto, getAuthHeaders())
export const deleteProduct = (id) => axios.delete(`${BASE_URL}/productos/${id}`, getAuthHeaders())
export const updateProduct = (id, data ) => axios.put(`${BASE_URL}/productos/${id}`, data, getAuthHeaders() )