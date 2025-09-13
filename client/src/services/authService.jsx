import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_URL;

export const createUser = (user) => {return axios.post(`${BASE_URL}/auth/register`, user)};
export const loginUser = (user) => {return axios.post(`${BASE_URL}/auth/login`, user)};