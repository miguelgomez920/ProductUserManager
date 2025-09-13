import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
import { Navigate } from "react-router-dom";

const RutaPrivada = ({children})=>{
    const { isAuthenticated, loading} = useContext(AuthContext);
    if (loading) {
    return <p>Cargando...</p>; // ⏳ Evita redirección prematura
         }
     return isAuthenticated ? children : <Navigate to="/" />;
}

export default RutaPrivada;