//============= Imports =================
import { useContext } from "react";
import { Link } from "react-router-dom";

//============ Contexto global ==========
import { AuthContext } from "../context/AuthContext";

//============= Iconos ==================
import { FiLogOut } from "react-icons/fi";   // Feather Icons
import { HiUsers } from "react-icons/hi2"; // Heroicons 2
import { FaBoxOpen } from "react-icons/fa";   // FontAwesome
import { MdDashboard } from "react-icons/md";

//============= Images ==================
import WomanImage from "../assets/pngwing.com.png";

//============= componentes reutilizables =====
//componente funcional para los botones
function ActionLink({ to, icon, children, className, ariaLabel }) {
    const Icon = icon;
  return (
    <Link
      to={to}
      aria-label={ariaLabel}
      className={`flex justify-center items-center gap-2 h-10 px-4 rounded-2xl font-bold shadow-md text-white hover:brightness-110 ${className}`}
    >
      <Icon size={22} />
      {children}
    </Link>
  );
}

//================= Componente principal Dashboard =======================
export default function Dashboard(){

    //Estados y constantes
    const { usuario, logout} = useContext(AuthContext);
    const isAdmin = usuario?.role === "admin";
    const isEmpleado = usuario?.role === "empleado";

    //=================== Render JXS ========================
    return (

        <div className="bg-gradient-to-r from-blue-100 to-blue-300 min-h-screen ">
            <header className="bg-white/85 px-2 flex justify-between items-center gap-3 shadow w-full h-[80px]">
                <h1 className="text-sm lg:text-2xl text-gray-800 font-bold flex items-center gap-3 "><MdDashboard color="black" size={55}/>Panel de Administración</h1>
                <button className="bg-red-500  flex justify-center items-center gap-1 text-sm md:text-[16px]  px-4 h-10  font-bold 
                                    rounded-2xl text-gray-800 hover:bg-red-600" onClick={logout}> <FiLogOut size={22}/> Cerrar sesión</button>
            </header>

            <main className="h-screen flex justify-center items-center px-4  ">
                <div className="relative bg-white/85 shadow-2xl flex flex-col md:ml-20 lg:ml-25 p-5 justify-center items-center h-[320px] w-[360px] rounded-2xl">
                     <div className="relative flex flex-col items-center mb-6">
                        <div className={`absolute bottom-[120px] ${isEmpleado? "bottom-[150px]": ""} w-20 h-20 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white text-3xl font-bold shadow-md`}>
                            {usuario?.nombre?.charAt(0).toUpperCase()}
                        </div>
                        <h2 className="mt-3 font-bold text-2xl text-gray-800">¡Bienvenid@!</h2>
                        <p className="text-gray-600 text-lg">{usuario?.nombre}</p>
                        <p className="mt-5 text-sm text-gray-500 text-center">
                            Selecciona una opción para comenzar a gestionar el sistema.
                        </p>
                    </div>

                   
                    <div className="flex flex-col gap-5">

                         <ActionLink
                        to="/gestionproductos"
                        icon={FaBoxOpen}
                        className="bg-amber-400"
                        ariaLabel="Ir a gestionar productos"
                        >
                        Gestionar productos
                        </ActionLink>

                        {isAdmin && (
                        <ActionLink
                            to="/gestionusuarios"
                            icon={HiUsers}
                            className="bg-blue-500"
                            ariaLabel="Ir a gestionar usuarios"
                        >
                            Gestionar usuarios
                        </ActionLink> )}


                        {/* {usuario?.role === "admin"?(
                            <>
                            <Link to='/gestionproductos'><button className="bg-amber-300 flex justify-center items-center gap-2 text-white h-10 w-70 rounded-2xl font-bold 
                                                shadow-md hover:bg-amber-400"><FaBoxOpen size={22} /> Gestionar productos</button></Link> 
                            <Link to='/gestionusuarios'><button className="bg-blue-400 flex justify-center items-center gap-2 text-white h-10 w-70 rounded-2xl font-bold 
                                                shadow-md hover:bg-blue-500"><HiUsers size={22}/> Gestionar usuarios</button></Link>
                            </>
                                  ):(<Link to='/gestionproductos'><button className="bg-amber-300 flex justify-center items-center gap-2 text-white h-10 w-70 rounded-2xl font-bold 
                                                shadow-md hover:bg-amber-400"><FaBoxOpen size={22} /> Gestionar productos</button></Link> )} */}
                    </div>




                <img 
                    src={WomanImage} 
                    alt="Presentando opciones" 
                    // className="hidden md:block absolute left-[329px] bottom-[10px] w-[300px] h-[330px]" 
                    className=" hidden md:block absolute -top-2 -left-53   w-[300px] h-full" 
                />

                </div>

            </main>


        </div>

    )


}