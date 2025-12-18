//============= Imports ================= 
import {Link, useNavigate} from 'react-router-dom'
import { useState, useContext } from 'react'
import Swal from 'sweetalert2'

//============ Contexto global ==========
import { AuthContext } from "../context/AuthContext";

//============= Iconos ==================
import { FaSignInAlt } from "react-icons/fa";  // Iniciar sesión
import { FaUser } from "react-icons/fa";       // Usuario
import { FaKey } from "react-icons/fa";        // Contraseña

//============= Servicios ===============
import { loginUser } from '../services/authService'


//================= Componente principal GestionUsuarios =======================
export default function Login(){

  
  //Estados y constantes
  const [correo, setCorreo] = useState("")
  const [password, setPassword] = useState("")
  const [errores, setErrores] = useState({}); 
  
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  
  //Validacion general (cuando haces submit)
  const validar = ()=>{
      let nuevosErrores = {};
      if (!correo.trim()) {
        nuevosErrores.correo = "El correo es obligatorio";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        nuevosErrores.correo = "El correo no es válido";
      }

      if (!password.trim()) { nuevosErrores.password = "La contraseña es obligatoria";}

      setErrores(nuevosErrores);

      // si hay errores, retorna true
      return Object.keys(nuevosErrores).length > 0 ;
  }

   // VALIDACIÓN en tiempo real (campo por campo)
  const validarCampo = (name, value) => {
      let errorMsg = "";

      if (name === "correo") {
          if (!value.trim()) errorMsg = "El correo es obligatorio";
          else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errorMsg = "El correo no es válido";
      }

      if (name === "password") {
          if (!value.trim()) errorMsg = "La contraseña es obligatoria";
      }

      //mantiene los errores anteriores y actualiza solo el campo que cambió, en vez de borrar todo el objeto de errores.
      setErrores((prev) => ({ ...prev, [name]: errorMsg })); //...prev → Copia todos los errores anteriores que ya había guardados., [name]: errorMsg → Actualiza solo el campo que corresponde (name puede ser "correo" o "password").
  }

  //=================== logica de negocio / handlers (reglas y decisiones en el frontend, ) =====================

  //Controla la entrega de los datos a la peticion de login 
  const handleLogin = async (e) => {

      e.preventDefault();

      if(validar()) return;

    try {

      const usuario = {
      correo : correo.trim(),
      password : password.trim()
    }
      
      const response = await loginUser(usuario)
      console.log(response);
      login(response.data.token, response.data.usuario);  
      console.log(response.data.message)
       Swal.fire({
          title: '¡Acceso Concedido!',
          text: response.data.message,
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
              });             
        
      navigate("/dashboard")
    } catch (error) {
       console.log(error.response.data.message)
       Swal.fire({
              title: "<strong>Error en el inicio de sesión</strong>",
              html: `<i>${error.response?.data?.message || "Ocurrió un error inesperado."}</i>`,
              icon: "error",
              confirmButtonText: "Entendido",
               });             
    }

  }


  //=================== Render JXS ========================
    return(
    
      <div className='flex justify-center items-center bg-gradient-to-r from-blue-100 to-blue-300 h-screen px-8' >
        <div className='bg-[#ffff] w-[440px] h-[370px] rounded-2xl mt-8 '>
                <h1 className='flex justify-center items-center gap-3 font-bold text-2xl mt-6'><FaSignInAlt size={30}/>Iniciar Sesión</h1>

                <form onSubmit={handleLogin} className='flex flex-col p-6'>
                  <label 
                  className='text-sm text-gray-700 font-medium' htmlFor="email">Correo electrónico </label>
                  <div className='flex justify-center items-center gap-2 '>
                    <FaUser size={22}/>                  
                    <input 
                      className='mt-1 border border-gray-300 w-full  p-2 rounded-[6px] focus:outline-none focus:border-[#155DFC]'
                      value={correo}
                      onChange={(e)=>{
                                  setCorreo(e.target.value)
                                  validarCampo("correo", e.target.value)}}
                      id='email' 
                      type="email" 
                      placeholder='ejemplo@correo.com' />
                  </div>
                      {errores.correo && <p className="text-red-500 ml-8 text-[13px]">{errores.correo}</p>} 

                 
                  <label className='text-sm mt-4 text-gray-700 font-medium' htmlFor="password">Contraseña </label>
                   <div className='flex justify-center items-center gap-2 '>
                    <FaKey size={22}/>
                    <input 
                      className='mt-1 border border-gray-300 w-full  p-2 rounded-[6px] focus:outline-none focus:border-[#155DFC]'
                      value={password}
                      onChange={(e)=>{
                                  setPassword(e.target.value)
                                  validarCampo("password", e.target.value)}}
                      id='password' 
                      type="password" 
                      placeholder='••••••••'
                      autoComplete="on" />                  
                  </div>
                    {errores.password && <p className="text-red-500 ml-8 text-[13px]">{errores.password}</p>} 
                  <button 
                    className='mt-5 bg-[#155DFC] h-10 font-bold text-white rounded-2xl hover:bg-[#1252dd]'>Entrar</button>
                  <p className='text-center mt-5 text-gray-600 text-sm '>¿No tienes cuenta? {" "}
                      <Link className="text-blue-600 hover:underline" to="/register">Regístrate</Link>                   
                  </p>
                </form>

          </div>
      </div>
               
    )
}

