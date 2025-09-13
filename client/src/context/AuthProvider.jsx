import React, { useState, useRef, useEffect, useCallback } from "react";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode";
import Swal from 'sweetalert2'

// Proveedor del contexto
export const AuthProvider = ({ children }) => { 

// Estados
 const [token, setToken] = useState(null);
 const [usuario, setUsuario] = useState(null);
 const [loading, setLoading] = useState(true); //para que espere a que se recupere el token del localStorage y decida si lo saque al login o no, y no lo saque de una cuando refrescamos el dashboard

 const navigate = useNavigate();

 const logoutTimerRef = useRef(null);

 const isAuthenticated = !!token; //el doble !! Se usa cuando queremos evaluar si un valor "existe" de forma segura, sin tener que escribir if (token !== null && token !== undefined && token !== "") {return true} else {return false}. Porque token puede ser una string vacía, null, undefined, o incluso un valor que no sea exactamente false, pero que se considera "falsy"

 // Funcion para cerrar sesion, con useCallback (se memoriza, no cambia en cada render)
  const logout = useCallback(() => {
    localStorage.clear();
    setToken(null);
    setUsuario(null);

    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current);
    }

    navigate("/");
  }, [navigate]); // depende solo de navigate, es decir, Esta función logout solo se volverá a crear si la funcino navigate cambia

 // Función para programar logout automático, con useCallback (depende de logout)
 const programarLogout = useCallback(
  (exp)=>{
  const tiempoRestante = exp * 1000 - Date.now();
  const minutosRestantes = Math.floor(tiempoRestante / (1000 * 60));
  console.log("Tiempo restante:", minutosRestantes, "minutos");

  if(logoutTimerRef.current) { //Si ya existe un temporizador programado (logoutTimerRef.current), lo eliminamos con clearTimeout() para evitar que se ejecute más de uno. nota: .current es la propiedad donde React guarda el valor persistente de ese ref.
    clearTimeout(logoutTimerRef.current); 
  }

  if(tiempoRestante > 0){ //Si el tiempo restante es positivo, significa que el token aún no ha expirado. (por ende creamos otro temporizador con setTimeout)
    logoutTimerRef.current = setTimeout(()=>{                       // Usamos useRef porque nos permite mantener el temporizador
      Swal.fire({                                                   // de forma persistente entre renders del componente.
      icon: "warning",                                              // Con useState también podríamos guardarlo, pero provocaría
      title: "Sesión expirada",                                     // un re-render inecesarios (ya que no se mostraran en pantalla) cada vez que se actualice el estado (el setTimeout retorna un id unico).
      text: "⏳ Tu sesión ha expirado. Inicia sesión nuevamente.",  // En cambio, si lo guardáramos en una variable normal, 
      confirmButtonText: "Iniciar sesión",                          // se reiniciaría en cada render, perdiendo la referencia al temporizador.
      confirmButtonColor: "#3085d6",
      background: "#fff",
      color: "#000",
    }).then(() => { //usamos el .then ya que la funcion setTimeout es una funcion asincronica
      logout();
    });                                                                                                                                                                                                                  
    }, tiempoRestante)
  }else { //significa que el tiempo ya ha expirado (este bloque normalmente ocurre cuando estamos refrescando la pagina)
    logout();
  }
}, [logout] //depende de logout
 );
 
// Función para iniciar sesión
  const login = (token, usuario) => {
    const decoded = jwtDecode(token)
    localStorage.setItem("token", token);//Guarda el token JWT recibido desde el backend en el almacenamiento local del navegador.
    localStorage.setItem("user", JSON.stringify(usuario));//se usa JSON.stringify para pasarlo a string porque solo se pueden guardar strings en localStorage.
    setToken(token);
    setUsuario(usuario);
    programarLogout(decoded.exp);
  }

    //recupera valores del localStorage y verificar token cada que la persona cierra la pagina y se vuelve a meter o cada que la refresca
    useEffect(() => { 
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken) { //Si hay un token guardado, se procede a verificar si es válido o no ha expirado.
      try {
        const decoded = jwtDecode(storedToken); // con jwtDecode decodificamos el token para poder asi ingresar a su contenido (especialmente el payload)
        if (Date.now() >= decoded.exp * 1000) { //Verifica si la fecha actual ya superó la fecha de expiración del token, decoded.exp está en segundos, pero Date.now() está en milisegundos, por eso se multiplica por 1000.
          logout(); // Token expirado
        } else {
          setToken(storedToken); //Si el token todavía es válido, lo guarda en el estado global (usando useState).
          setUsuario(JSON.parse(storedUser)); // Convierte el string guardado del usuario a un objeto JavaScript y lo guarda en el estado.
          programarLogout(decoded.exp); // <-- programamos expiración
        }
      } catch {
        logout(); // Token inválido
      }
    }

     setLoading(false); // ✅ Marcamos que ya terminamos de verificar
  }, [logout, programarLogout]); //el useEffect se ejecuta una vez se haya renderizado y tambien cada vez que logout o programarLogout cambien, nota: normalmente cuando refrescamos estas cambian pero lo que cambian son sus referencias, entonces por eso usamos useCallback para memorizar esas referencias y que no se detecten como si hubieran cambiado


    return (
        <AuthContext.Provider //Este componente es el que hace posible compartir valores globales (token, usuario, funciones) con todos los componentes hijos que estén dentro del provider.
            value={{    //Aquí defines qué valores y funciones vas a compartir con los componentes que usen el contexto.   
                login,
                logout,
                token,
                usuario,
                isAuthenticated,
                loading   
            }}
            >
            {children}  {/*todo lo que pongas dentro de <AuthProvider> ... </AuthProvider> en tu árbol de componentes se va a renderizar aquí, teniendo acceso al contexto. */}
        </AuthContext.Provider>
          );
}