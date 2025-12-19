//============ Orden comun en proyectos reales ================
// 1. Imports (por tipo)
// 2. Constantes y helpers
// 3. Componente principal:
//    3.1. useState
//    3.2. useForm
//    3.3. funciones de negocio
//    3.4. useEffect
//    3.5. return (JSX)

//============= Imports =================
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import Swal from 'sweetalert2'

//============= Iconos ==================
import { HiUsers } from "react-icons/hi2"; // Heroicons 2

//============= Servicios ===============
import { getAllUsers,
         updateUser, 
         deleteUser} from "../services/userService"


//============ Validacion ===============
import { editUserSchema } from "../utils/validationSchema";

//============ Constantes y helpers (funciones reutilizables que no están ligados directamente al estado y la lógica del componente (setEditingId, reset, setFocus),) ===============
//Valores iniciales de los inputs
const initialDefaults = {
    nombre : "",
    correo : "",
    password : "",
    role : "",
}

//================= Componente principal GestionUsuarios =======================
export default function GestionUsuarios () {

//Estados
const [userArray, setUserArray] = useState([]);
const [editingId, setEditingId] = useState(null);


//Configuracion del useForm
const {
    register,
    handleSubmit,
    formState : {errors},
    reset,
    setFocus
} = useForm ({
    resolver : yupResolver(editUserSchema),
    defaultValues : initialDefaults,
})


//=================== logica de negocio /handlers (reglas y decisiones en el frontend, ) =====================

//useEffect para mostrar todos los usuarios una vez de haya renderizado el componente
 useEffect(()=>{
        getUsuarios();
    }, []);

//Peticion para obtener todos los usuarios
const getUsuarios = async ()=>{
    
    try {
        const result = await getAllUsers();
        setUserArray(result.data);
        
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "No se logro obtener los usuarios!",
             footer: error.message               
                    });
    }
}

//Peticion para actualizar los usuarios
const updateUsuario = async (usuario)=>{
    try {
       await updateUser(editingId, usuario);  
       Swal.fire({
                 title: "<strong>Actualizacion exitosa</strong>",
                 html: `<i>El usuario <strong>${usuario.nombre}</strong> fue actualizado correctamente.</i>`,
                 icon: "success",
                 timer: 3000,
                 showConfirmButton: false,
                  });
       await getUsuarios();
       reset(initialDefaults);
       setEditingId(null);
    } catch (error) {
        Swal.fire({
                  title: "<strong>Error en el registro</strong>",
                  html: `<i>${error.response?.data?.message || "Ocurrió un error inesperado."}</i>`,
                  icon: "error",
                  confirmButtonText: "Entendido",
              });
    }
}


// Entrar al modo edicion
const startEdit = (elemento)=>{
    setEditingId(elemento.id);
    // console.log("editingID:", editingId)
    reset({
    nombre: elemento.nombre ?? "", //con el ?? estamos diciendo que le de el valor de la derecha si es null o undefined.
    correo : elemento.correo ?? "",
    password: elemento.password ?? "",
    role: elemento.role ?? "",
    })
    setFocus("nombre");   
}

// Cancelar edición
  const cancelEdit = () => {
    reset(initialDefaults); //vuelve a poner todos los valores en default
    setEditingId(null);
    setFocus("nombre");
  };

//Peticion para eliminar el usuario
const deleteUsuario = async (elemento)=>{
        cancelEdit();
        console.log("editing:", editingId)
        const result = await Swal.fire({
                title: "Confirmar eliminado",
                html: "<i>¿Realmente desea eliminar a <strong>" + elemento.nombre + "</strong>?</i>",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Si, eliminarlo!",
                    });
        
          if (result.isConfirmed) {
            try {   
              await deleteUser(elemento.id); // realizamo peticion para eliminar el producto 
              await getUsuarios(); // Refrescamos la lista y limpiamos
              Swal.fire({
                html: "<strong>" + elemento.nombre + "</strong> fue eliminado",
                icon: "success",
                timer: 3000,
              });
            } catch (error) {
              // Capturamos cualquier fallo
              Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "No se logró eliminar el usuario!",
                footer: error.message,
              });
            }
          }
}



    //====================== Render JSX ==============================

    return (

        <div className=" bg-gradient-to-r from-blue-100 to-blue-300 min-h-screen">

            <header className=" flex justify-center items-center shadow w-full h-[80px] bg-white/85 text-2xl">
                <h1 className="flex gap-3 items-center font-bold"><HiUsers size={40} className="text-blue-600"/>GESTIONAR USUARIOS</h1>
            </header>

            <main className="">

                <section className=" flex flex-col items-center gap-5 px-5 py-5 lg:flex-row">

                    <div className="bg-[#ffff]  rounded-2xl w-[350px] p-5 ">

                        <h1 className="text-2xl font-semibold">Editar usuario</h1>
                        <form className="flex flex-col" onSubmit={handleSubmit(updateUsuario)}  >
                            <label className="text-lg text-gray-700 font-medium mt-3" htmlFor="nombre">Nombre</label>
                            <input 
                            className={`border border-gray-300 p-1 rounded-[5px] focus:outline-none focus:border-[#155DFC] ${!editingId?"bg-gray-300/50":""}`}
                            id="nombre" 
                            type="text" 
                            disabled={!editingId}
                            {...register("nombre")}
                            placeholder="Escribe el nombre"  />
                            {errors.nombre && <p className="text-red-500 text-[13px]">{errors.nombre.message}</p>}

                            <label className="text-lg text-gray-700 font-medium mt-3" htmlFor="correo">Correo</label>
                            <input 
                            className={`border border-gray-300 p-1 rounded-[5px] focus:outline-none focus:border-[#155DFC] ${!editingId?"bg-gray-300/50":""}`} 
                            id="correo"
                            type="email"
                            disabled={!editingId} 
                            {...register("correo")}
                            placeholder="Escribe el correo"  />
                            {errors.correo && <p className="text-red-500 text-[13px]">{errors.correo.message}</p>}

                            <label className="text-lg text-gray-700 font-medium mt-3" htmlFor="password">Password</label>
                            <input 
                            className={`border border-gray-300 p-1 rounded-[5px] focus:outline-none focus:border-[#155DFC] ${!editingId?"bg-gray-300/50":""}`}
                            id="password" 
                            type="password"
                            disabled={!editingId} 
                            {...register("password")}
                            placeholder="Escribe la contraseña"  />
                            {errors.password && <p className="text-red-500 text-[13px]">{errors.password.message}</p>}

                            <label className="text-lg text-gray-700 font-medium p-1 rounded-[5px] mt-3" htmlFor="role">Role</label>
                            <input 
                            className={`border border-gray-300 p-1 rounded-[5px] focus:outline-none focus:border-[#155DFC] ${!editingId?"bg-gray-300/50":""}`}
                            id="role" 
                            type="text" 
                            disabled={!editingId}
                            {...register("role")}
                            placeholder="Escribe el rol"  />
                            {errors.role && <p className="text-red-500 text-[13px]">{errors.role.message}</p>}

                            <div className="flex justify-center gap-4 mt-5">
                            <button 
                            className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white px-3 py-1 rounded-lg w-[120px] h-[45px] font-bold shadow-md transition"
                            type="submit" >Editar</button>
                            
                            </div>

                        </form>

                    </div>

                    <div className="min-w-[370px] w-full max-w-[900px] mx-auto bg-[#ffff]  p-5 rounded-2xl max-h-[80vh]  overflow-y-auto overflow-x-auto md:overflow-x-visible">


                    <div className="flex justify-between">
                        <h1 className="text-2xl mb-3 font-semibold" >Listado</h1>
                        <p className="font-medium text-black/60">Total: {userArray.length}</p>
                    </div>

                    <table className="text-[14px] lg:text-[16px] border-collapse border-2 border-gray-300">
                        <thead>
                            <tr className="bg-blue-600 h-[40px] text-white">
                                <th className="border border-gray-300 p-1">ID</th>
                                <th className="border border-gray-300 p-1">Nombre</th>
                                <th className="border border-gray-300 p-1">Correo</th>
                                <th className="border border-gray-300 p-1" >Password</th>
                                <th className="border border-gray-300 p-1">Role</th>
                                <th className="border border-gray-300 p-1">Accion</th>

                            </tr>
                        </thead>
                        <tbody>

                            {userArray.map((elemento)=>{

                            return (
                                    <tr key={elemento.id} onClick={()=>{startEdit(elemento)}} className={ `${editingId === elemento.id ? "bg-green-100/60": "odd:bg-gray-100 even:bg-gray-50 hover:bg-gray-200 transition"}`} >

                                        <td className="border border-gray-300 py-2 px-1">{elemento.id}</td>
                                        <td className="border border-gray-300 py-2 px-1 max-w-[140px] break-words whitespace-normal">{elemento.nombre}</td>
                                        <td className="border border-gray-300 py-2 px-1 max-w-[250px] break-words whitespace-normal">{elemento.correo} </td>
                                        <td className="border border-gray-300 py-2 px-1 max-w-[300px] break-words whitespace-normal">{elemento.password}</td>
                                        <td className="text-center border border-gray-300 py-2 px-1 w-[80px] break-words whitespace-normal">{elemento.role}</td>
                                        <td className="text-center border border-gray-300 py-2 px-1 w-[80px] break-words whitespace-normal">
                                            <button 
                                                className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white 
                                                        px-1 py-1 mx-2 rounded-lg w-[90px] h-[35px] font-bold shadow-md transition"
                                                onClick={(e)=>{
                                                    e.stopPropagation();        // <- evita que llegue al <tr>
                                                    deleteUsuario(elemento)}} >Eliminar</button>
                                        </td>
                                    </tr>
                            ) 
                                
                            
                            })

                            }

                            
                        
                            
                        </tbody>
                    </table>

                    </div>

                            {/* <div className="bg-amber-300 flex justify-center items-center">

                                   <div className="bg-red-600 min-w-[200px] max-w-[400px] h-20 mt-20 mx-auto"> </div>
                            </div> */}

                
                </section>


            </main>
            
        </div>

       
    )
    

}
