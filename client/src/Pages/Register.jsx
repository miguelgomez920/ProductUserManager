//============= Imports ================= 
import {useNavigate, Link } from "react-router-dom"
import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import Swal from 'sweetalert2'

//============= Iconos ==================
import { FaUserPlus } from "react-icons/fa";   // Registrar nuevo usuario
import { FaIdBadge } from "react-icons/fa";    // Nombre completo
import { FaEnvelope } from "react-icons/fa";   // Correo
import { FaLock } from "react-icons/fa";       // Contraseña
import { FaCheckCircle } from "react-icons/fa"; // Confirmar Contraseña

//============= Servicios ===============
import { createUser} from "../services/authService";

//============ Validacion ===============
import { registerSchema } from "../utils/validationSchema";

//================= Componente principal Register =======================
export default function Register () {



   const navigate = useNavigate();

    //configura React Hook Form, diciendole que tambien aplique el schema de validacion de yup
   const {
        register, //Sirve para "enlazar" cada input al sistema de validación y estado de React Hook Form.
        handleSubmit, //Función que procesa el formulario y ejecuta las validaciones.
        formState: { errors, isSubmitting } //Objeto que contiene los mensajes de error de cada campo. en este caso estamos usando una desestructuracion anidada es como hacer: const { formState } = useForm(); const { errors } = formState;
    } = useForm({
        resolver: yupResolver(registerSchema) //Valida los datos usando el esquema registerSchema que hicimos con Yup, y devuélveme los errores en el formato que React Hook Form entiende.
    });
     
    //=================== logica de negocio / handlers (reglas y decisiones en el frontend, ) =====================

    //Controla la entrega de los datos a la peticion del register
    const handleRegister = async (data)=> {                                                             
             try {
                const response = await createUser(data);
                console.log("respuesta:", response.data.message)
                
                    Swal.fire({
                        title: "<strong>Registro exitoso</strong>",
                        html: `<i>El usuario <strong>${data.nombre}</strong> fue registrado correctamente.</i>`,
                        icon: "success",
                        timer: 3000,
                        showConfirmButton: false,
                        });

                navigate('/'); //redirecciona al login

             } catch (error) {
                 console.log(error.response?.data?.message)
                 Swal.fire({
                    title: "<strong>Error en el registro</strong>",
                    html: `<i>${error.response?.data?.message || "Ocurrió un error inesperado."}</i>`,
                    icon: "error",
                    confirmButtonText: "Entendido",
                });
                 
             }

    }
   
    //=================== Render JXS ========================
    return (
      <div className='flex justify-center items-center bg-gradient-to-r from-blue-100 to-blue-300 min-h-screen px-4 '>
        
        <div className='bg-white w-[440px] mb-14 rounded-2xl mt-4 '>
            <h1 className='flex justify-center items-center gap-3 font-bold text-2xl mt-5'><FaUserPlus size={30}/>Registrarse</h1>

            <form className="flex flex-col p-6" onSubmit={handleSubmit(handleRegister)}>
                <label className="text-sm text-gray-700 font-medium" htmlFor="nombre">Nombre completo</label>
                <div className='flex justify-center items-center gap-2 '>
                <FaIdBadge size={22}/>
                <input 
                    // className="mt-1 border border-gray-300 rounded-[6px] p-2 focus:outline-none focus:border-[#155DFC]" 
                    className={`mt-1 border w-full border-gray-300 ${errors.nombre?"border-red-500" : "border-gray-300"} rounded-[6px] p-2 focus:outline-none focus:border-[#155DFC] `}                    
                    type="text"
                    id="nombre" 
                    disabled = {isSubmitting}
                    autoComplete="name" //usar autoComplete es de buena practica porque ayuda a los navegadores y gestores de contraseñas a identificar correctamente los campos, mejorando la usabilidad y reduciendo errores de entrada.
                    aria-invalid={!!errors.nombre} //aria-invalid={!!errors.campo} es un atributo de accesibilidad (ARIA) que indica a los lectores de pantalla si un campo del formulario tiene un error de validación.
                    {...register("nombre")}
                    placeholder="Escribe tu nombre" />  

                </div>
                    {errors.nombre && <p className="text-red-500 ml-8 text-[13px]">{errors.nombre.message}</p>}

                <label className="text-sm text-gray-700 font-medium mt-4" htmlFor="correo">Correo electrónico</label>
                <div className='flex justify-center items-center gap-2 '>
                <FaEnvelope size={22}/>
                <input 
                    className={`mt-1 border w-full border-gray-300 ${errors.correo?"border-red-500":"border-gray-300"} rounded-[6px] p-2 focus:outline-none focus:border-[#155DFC]`}
                    type="email"
                    id="correo"
                    disabled = {isSubmitting}
                    autoComplete="email"
                    aria-invalid={!!errors.correo}
                    {...register("correo")} 
                    placeholder="Escribe tu correo" />    

                </div>
                    {errors.correo && <p className="text-red-500 ml-8 text-[13px]">{errors.correo.message}</p>}

                <label className="text-sm text-gray-700 font-medium  mt-4" htmlFor="password">Contraseña</label>
                <div className='flex justify-center items-center gap-2 '>
                <FaLock size={22}/>
                <input 
                    className={`mt-1 border w-full border-gray-300 ${errors.password?"border-red-500":"border-gray-300"} rounded-[6px] p-2 focus:outline-none focus:border-[#155DFC]`}                   
                    type="password" 
                    id="password"
                    disabled = {isSubmitting}
                    autoComplete ="new-password"
                    aria-invalid={!!errors.password}
                    {...register("password")}
                    placeholder="Escribe la contraseña"/>  

                </div>
                    {errors.password && <p className="text-red-500 ml-8 text-[13px]">{errors.password.message}</p>}

                <label className="text-sm text-gray-700 font-medium  mt-4" htmlFor="confirmPassword">Confirmar contraseña</label>
                <div className='flex justify-center items-center gap-2 '>
                <FaCheckCircle size={22}/>
                <input 
                    className={`mt-1 border w-full border-gray-300 ${errors.confirmPassword?"border-red-500":"border-gray-300"} rounded-[6px] p-2 focus:outline-none focus:border-[#155DFC]`}
                    type="password" 
                    id="confirmPassword"
                    disabled = {isSubmitting}
                    autoComplete ="new-password"
                    aria-invalid={!!errors.confirmPassword}
                    {...register("confirmPassword")}
                    placeholder="Escribe la contraseña"/>  
                </div>
                    {errors.confirmPassword && <p className="text-red-500 ml-8 text-[13px]">{errors.confirmPassword.message}</p>}

                    <button 
                     type="submit" 
                     className='mt-5 bg-[#155DFC] h-10 font-bold text-white rounded-2xl hover:bg-[#1252dd] flex justify-center items-center gap-4 pr-6'>
                       {isSubmitting && <span className="animate-spin border-4 border-t-transparent rounded-full w-5 h-5"></span>}
                       {isSubmitting ? "Enviando..." : "Registrarse"} 
                    </button>  

                    <p className="text-center mt-5 text-gray-600 text-sm">
                        ¿Ya tienes cuenta?{" "}
                        <Link className="text-blue-600 hover:underline" to="/">Inicia sesión</Link>
                    </p>
                   
            </form>        
        </div>

      </div>
            
    )
}