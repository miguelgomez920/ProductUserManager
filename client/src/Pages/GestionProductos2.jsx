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
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Swal from "sweetalert2";

//============= Iconos ==================
import { FaBoxOpen } from "react-icons/fa"; // FontAwesome

//============= Servicios ===============
import {
  createProduct,
  getAllProducts,
  deleteProduct,
  updateProduct,
} from "../services/productService";

//============ Validacion ===============
import { productSchema } from "../utils/validationSchema";

//============ Constantes y helpers (funciones reutilizables que no están ligados directamente al estado y la lógica del componente (setEditingId, reset, setFocus),) ===============

//Valores iniciales de los inputs
const initialDefaults = {
  nombre: "",
  precio: "",
  categoria: "",
  cantidad: "",
  descripcion: "",
  descuento_pct: 0,
  promo_activa: false,
  promo_inicio: "",
  promo_fin: "",
};

//Variable reutilizable de clase de tailwind
const tdClass = "border border-gray-300 py-2 px-1";

// Función para formatear un número con separadores de miles (estilo Colombia)
const formatMiles = (v) => {
  if (v === null || v === undefined || v === "") return "";
  const n = Number(v);
  if (Number.isNaN(n)) return ""; // Si la conversión no da un número válido (NaN), retornar cadena vacía
  return new Intl.NumberFormat("es-CO").format(n); // Usar Intl.NumberFormat para formatear con separadores de miles según locale "es-CO" Ejemplo: 1234567 → "1.234.567"
};

// Función que convierte un string con separadores de miles (puntos) a número
const parseMiles = (str) => {
  if (!str) return 0; // Si el valor recibido es falsy (null, undefined, "", 0, etc.) retornar 0
  // quitar puntos
  const raw = str.toString().replace(/\./g, ""); // Convertir el valor a string y eliminar todos los puntos (separadores de miles) // Ejemplo: "1.234.567" → "1234567"
  const n = Number(raw); // Convertir el string limpio en un número
  return Number.isNaN(n) ? 0 : n; // Si la conversión falla (es NaN), devolver 0,  Si es válido, devolver el número convertido
};

//================= Componente principal GestionProductos =======================
export default function GestionProductos2() {
  //Estados
  const [productosArray, setProductos] = useState([]);
  const [editingId, setEditingId] = useState(null); // si editingId existe (tiene un valor) significa que el usuario le dio al boton editar
  const [loading, setLoading] = useState(false);

  //Configuracion del useForm
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setFocus,
    control,
  } = useForm({
    resolver: yupResolver(productSchema),
    defaultValues: initialDefaults,
  });

  //=================== logica de negocio /handlers (reglas y decisiones en el frontend, ) =====================

  //Peticion para crear producto
  const handleCreate = async (producto) => {
    // for (let elemento in producto) { // elemento representa cada clave del objeto producto
    // console.log(`${elemento}: ${typeof(producto[elemento])}`);
    // }
    try {
      await createProduct(producto);
      Swal.fire({
        title: "<strong>Registro exitoso</strong>",
        html: `<i>El producto <strong>${producto.nombre}</strong> fue registrado correctamente.</i>`,
        icon: "success",
        timer: 3000,
        showConfirmButton: false,
      });
      reset(initialDefaults); //resetea todos los campos del form
      setFocus("nombre"); // opcional: vuelve a enfocar el primer campo
      await getProductos(); //actualizar la tabla
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "No se logro crear el producto!",
        footer: error.message,
      });
    }
  };

  //useEffect para mostrar todos los productos una vez de haya renderizado el componente
  useEffect(() => {
    getProductos();
  }, []);

  //Peticion para obtener todos los productos
  const getProductos = async () => {
    try {
      setLoading(true);
      const result = await getAllProducts();
      setProductos(result.data);
      //console.log(result.data); nota: en la consola del navegador se imprime dos veces pero no es “tu error”; es el comportamiento intencional del modo estricto en React 18 + strictMode en desarrollo que lo que hace es montar, luego desmontar y luego volver a montar el componente para detectar efectos con efectos secundarios. En producción imprimiria una sola vez, por ende no hay problema que se imprima dos veces.se puede evitar eso quitando el strictMode del main.jsx pero no es recomendable
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "No se logro obtener los productos!",
        footer: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  //Peticion para eliminar un producto
  const deleteProducto = async (elemento) => {
    cancelEdit();
    const result = await Swal.fire({
      title: "Confirmar eliminado",
      html:
        "<i>¿Realmente desea eliminar a <strong>" +
        elemento.nombre +
        "</strong>?</i>",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si, eliminarlo!",
    });

    if (result.isConfirmed) {
      try {
        await deleteProduct(elemento.id); // realizamo peticion para eliminar el producto
        await getProductos(); // Refrescamos la lista y limpiamos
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
          text: "No se logró eliminar el producto!",
          footer: error.message,
        });
      }
    }
  };

  //Peticion para actualizar un producto
  const updateProducto = async (data) => {
    try {
      await updateProduct(editingId, data);
      Swal.fire({
        title: "<strong>Actualizacion exitosa</strong>",
        html: `<i>El producto <strong>${data.nombre}</strong> fue actualizado correctamente.</i>`,
        icon: "success",
        timer: 3000,
        showConfirmButton: false,
      });
      reset(initialDefaults);
      await getProductos();
      setEditingId(null);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "No se logro actualizar el producto!",
        footer: error.message,
      });
    }
  };

  //formatea a YYYY-MM-DDTHH:mm para el <input type="datetime-local">
  const toLocalDatetime = (iso) => {
    if (!iso) return "";
    // Caso típico: "2025-09-21T14:05:33.000Z" -> "2025-09-21T14:05"
    const d = new Date(iso);
    const pad = (n) => String(n).padStart(2, "0");
    const yyyy = d.getFullYear();
    const mm = pad(d.getMonth() + 1);
    const dd = pad(d.getDate());
    const hh = pad(d.getHours());
    const mi = pad(d.getMinutes());
    return `${yyyy}-${mm}-${dd}T${hh}:${mi}`;
  };

  //Entrar a modo edición
  const startEdit = (elemento) => {
    setEditingId(elemento.id);
    reset({
      nombre: elemento.nombre ?? "", //con el ?? estamos diciendo que le de el valor de la derecha si es null o undefined.
      precio: elemento.precio ?? 0,
      categoria: elemento.categoria ?? "",
      cantidad: elemento.cantidad ?? "",
      descripcion: elemento.descripcion ?? "",
      descuento_pct: elemento.descuento_pct ?? 0,
      promo_activa: Boolean(elemento.promo_activa),
      promo_inicio: toLocalDatetime(elemento.promo_inicio),
      promo_fin: toLocalDatetime(elemento.promo_fin),
    });
    setFocus("nombre");
  };

  // Cancelar edición
  const cancelEdit = () => {
    reset(initialDefaults); //vuelve a poner todos los valores en default
    setEditingId(null);
    setFocus("nombre");
  };

  //=================== Render JXS ========================
  return (
    <div className="flex flex-col items-center  bg-gradient-to-r from-blue-100 to-blue-300 h-full">
      <header className="bg-white/85 flex  shadow w-full h-[80px] p-6 text-2xl justify-center px-3 sm:px-6">
        <h1 className="flex items-center gap-3 font-bold text-center text-lg sm:text-2xl">
          {" "}
          <FaBoxOpen size={45} className="text-blue-600 hidden sm:block" />
          <FaBoxOpen size={30} className="text-blue-600 sm:hidden" />
          GESTIONAR PRODUCTOS
        </h1>
      </header>

      <main className="bg-amber-300 w-full">
        <section className="bg-amber-600 flex flex-col items-center  sm:flex-row gap-5 px-3 sm:px-6">
          <div className=" bg-[#ffff] mt-6 p-5 rounded-2xl w-full sm:w-[350px] ">
            <h1 className="text-2xl font-semibold">
              {editingId ? "Editar producto" : "Nuevo producto"}
            </h1>

            <form
              className="flex flex-col p-6 w-full sm:w-[300px]"
              onSubmit={handleSubmit(editingId ? updateProducto : handleCreate)}
            >
              {" "}
              {/*si esta en modo de edicion, entonces entra a la funcion updateProducto y a esa es a la que le va a llegar la "data" que contiene el nombre de cada input y su respectivo valor, pero si no esta en modo edicion entonces significa que se va a crear un nuevo producto y ahi es donde va a llegar la "data" */}
              {/* --- Nombre --- */}
              <label
                className="text-lg text-gray-700 font-medium"
                htmlFor="nombre"
              >
                Nombre
              </label>
              <input
                className="border border-gray-300 p-1 focus:outline-none focus:border-[#155DFC] rounded-[5px]"
                id="nombre"
                type="text"
                {...register("nombre")}
                placeholder="Escribe el nombre"
                disabled={isSubmitting}
              />
              {/*que se desactive mientras carga la peticion*/}
              {errors.nombre && (
                <p className="text-red-500 text-[13px]">
                  {errors.nombre.message}
                </p>
              )}
              {/* --- Precio --- */}
              <label
                className="text-lg text-gray-700 font-medium mt-3"
                htmlFor="precio"
              >
                Precio
              </label>
              {/* <input
                    className="border border-gray-300 p-1 focus:outline-none focus:border-[#155DFC] rounded-[5px]" 
                    id="precio"
                    type="number" 
                    {...register("precio")}
                    placeholder="Escribe el precio"
                    disabled={isSubmitting}  /> */}
              <Controller
                name="precio" // Nombre del campo dentro del formulario (clave en los datos finales)
                control={control} // Objeto "control" de React Hook Form que maneja el estado interno
                render={(
                  { field } // RHF (react hook forms) te da props útiles en "field": field.value, field.onChange, field.onBlur, ref...
                ) => (
                  <input
                    id="precio"
                    type="text" //deja mostrar el valor formateado con puntos.
                    inputMode="numeric" // Hace que en móviles aparezca un teclado numérico (UX mejorada)
                    disabled={isSubmitting}
                    className="border border-gray-300 p-1 focus:outline-none focus:border-[#155DFC] rounded-[5px]"
                    value={field.value === 0 ? "" : formatMiles(field.value)} // mostrar formateado
                    onChange={(e) => field.onChange(parseMiles(e.target.value))} // guardar limpio, cada que se ejecuta el evento onChange, en RHF se renderiza unicamente el campo que cambio, en este caso "precio", por ende value va cambiando y formateando a la monde de colombia
                    placeholder="Escribe el precio"
                  />
                )}
              />
              {errors.precio && (
                <p className="text-red-500 text-[13px]">
                  {errors.precio.message}
                </p>
              )}
              {/* --- Categoria --- */}
              <label
                className="text-lg text-gray-700 font-medium mt-3"
                htmlFor="categoria"
              >
                Categoria
              </label>
              <input
                className="border border-gray-300 p-1 focus:outline-none focus:border-[#155DFC] rounded-[5px]"
                id="categoria"
                type="text"
                {...register("categoria")}
                placeholder="Escribe la categoria"
                disabled={isSubmitting}
              />
              {errors.categoria && (
                <p className="text-red-500 text-[13px]">
                  {errors.categoria.message}
                </p>
              )}
              {/* --- Cantidad --- */}
              <label
                className="text-lg text-gray-700 font-medium mt-3"
                htmlFor="cantidad"
              >
                Cantidad
              </label>
              <input
                className="border border-gray-300 p-1 focus:outline-none focus:border-[#155DFC] rounded-[5px]"
                id="cantidad"
                type="number"
                {...register("cantidad")}
                placeholder="Escribe la cantidad"
                disabled={isSubmitting}
              />
              {errors.cantidad && (
                <p className="text-red-500 text-[13px]">
                  {errors.cantidad.message}
                </p>
              )}
              {/* --- Descripcion --- */}
              <label
                className="text-lg text-gray-700 font-medium mt-3"
                htmlFor="descripcion"
              >
                Descripción
              </label>
              <input
                className="border border-gray-300 p-1 focus:outline-none focus:border-[#155DFC] rounded-[5px]"
                id="descripcion"
                type="text"
                {...register("descripcion")}
                placeholder="Escribe la descripción"
                disabled={isSubmitting}
              />
              {errors.descripcion && (
                <p className="text-red-500 text-[13px]">
                  {errors.descripcion.message}
                </p>
              )}
              {/* --- Descuento --- */}
              <label className="text-lg text-gray-700 font-medium mt-3">
                Descuento %
              </label>
              <input
                className="border border-gray-300 p-1 focus:outline-none focus:border-emerald-500  rounded-[5px]"
                type="number"
                step="0.01" //El atributo step en un <input type="number"> sirve para indicar el incremento permitido en los valores que el usuario puede introducir o seleccionar (por ejemplo, con las flechitas ↑ ↓ del input).
                {...register("descuento_pct")}
              />
              {errors.descuento_pct && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.descuento_pct.message}
                </p>
              )}
              {/* --- Promo activa --- */}
              <div className="mt-3 flex items-center">
                <input
                  id="promo_activa"
                  type="checkbox"
                  {...register("promo_activa")}
                  className="h-5 w-5 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500"
                />
                <label
                  htmlFor="promo_activa"
                  className="ml-2 block text-sm text-gray-700"
                >
                  Promoción activa
                </label>
              </div>
              {/* --- Fecha inicio --- */}
              <label className="text-lg text-gray-700 font-medium mt-3">
                Fecha de inicio
              </label>
              <input
                className="border border-gray-300 p-1 focus:outline-none focus:border-emerald-500  rounded-[5px]"
                type="datetime-local"
                {...register("promo_inicio")}
              />
              {errors.promo_inicio && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.promo_inicio.message}
                </p>
              )}
              {/* --- Fecha fin --- */}
              <label className="text-lg text-gray-700 font-medium mt-3">
                Fecha de fin
              </label>
              <input
                className="border border-gray-300 p-1 focus:outline-none focus:border-emerald-500  rounded-[5px]"
                type="datetime-local"
                {...register("promo_fin")}
              />
              {errors.promo_fin && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.promo_fin.message}
                </p>
              )}
              {editingId ? ( //ponemos los parentesis para agrupar y dar claridad
                <div className="flex justify-center gap-4 mt-5">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-yellow-300 to-yellow-400 hover:from-yellow-400 hover:to-yellow-500 text-white  py-2 rounded-lg w-[100px] font-bold shadow-md transition"
                  >
                    {isSubmitting ? "Actualizando..." : "Actualizar"}
                  </button>
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white py-2 rounded-lg w-[100px] font-bold shadow-md transition"
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-green-600 to-green-400 text-white  font-extrabold hover:from-green-700
                                  hover:to-green-500 mt-4 h-[45px]  tracking-wide"
                >
                  {isSubmitting ? "Registrando..." : "Registrar producto"}
                </button>
              )}
            </form>
          </div>

          <div className=" bg-[#ffff] mt-6 p-5 rounded-2xl max-h-[86vh] w-full sm:w-[950px] overflow-y-auto">
            <div className="flex justify-between">
              <h1 className="text-2xl mb-3 font-semibold">Listado</h1>
              <p className="font-medium text-black/60">
                Total: {productosArray.length} producto
                {productosArray.length === 1 ? "" : "s"}
              </p>
            </div>

            {loading ? (
              <p className="p-4 text-gray-500">Cargando productos…</p>
            ) : productosArray.length === 0 ? (
              <p className="p-4 text-gray-500 text-center">
                No hay productos registrados.
              </p>
            ) : (
              <div className="w-full overflow-x-auto">
                <table className="text-sm sm:text-[16px] border-collapse border-2 border-gray-300 min-w-[980px] sm:min-w-0">
                  <thead>
                    {/* <tr className="bg-blue-600 h-[40px] text-white">
                        <th className="border border-gray-300 p-1" >ID</th>
                        <th className="border border-gray-300 p-1" >Nombre</th>
                        <th className="border border-gray-300 p-1">Precio</th>
                        <th className="border border-gray-300 p-1">Categoría</th>
                        <th className="border border-gray-300 p-1">Cantidad</th>
                        <th className="border border-gray-300 p-1" >Descripción</th>
                        <th className="border border-gray-300 p-1" >Acciones</th>
                    </tr> */}
                    <tr className="bg-blue-600 h-[40px] text-white">
                      <th className="table-header-cell">ID</th>
                      {/*Utilizando clases centralizadas y personalizadas con tailwind con el @apply en el index.css*/}
                      <th className="table-header-cell">Nombre</th>
                      <th className="table-header-cell">Precio / Oferta</th>
                      <th className="table-header-cell">Categoría</th>
                      <th className="table-header-cell">Cantidad</th>
                      <th className="table-header-cell">Descripción</th>
                      <th className="table-header-cell">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productosArray.map((elemento) => {
                      return (
                        <tr
                          className={`${
                            elemento.id === editingId
                              ? "bg-green-100/60"
                              : "odd:bg-gray-100 even:bg-gray-50 hover:bg-gray-200 transition"
                          }  text-center  `}
                          key={elemento.id}
                        >
                          {/*Le ponemos key a cada <tr> para que React identifique y actualice eficientemente cada fila sin renderizar toda la lista (todo lo que esta adentro de return) y asi no afectar el rendimiento.*/}
                          <td className={`${tdClass} w-[30px]`}>{elemento.id}</td>
                          <td
                            className={`${tdClass} max-w-[150px] break-words whitespace-normal`}
                          >
                            {elemento.nombre}
                          </td>

                          <td className={tdClass}>
                            {elemento.descuento_aplica ? (
                              <>
                                <s className="text-gray-500 mr-1">
                                  {new Intl.NumberFormat("es-CO", {
                                    style: "currency",
                                    currency: "COP",
                                  }).format(elemento.precio)}
                                </s>
                                <span className="font-bold text-emerald-600">
                                  {new Intl.NumberFormat("es-CO", {
                                    style: "currency",
                                    currency: "COP",
                                  }).format(elemento.precio_final)}
                                </span>
                                <span className="ml-1 text-sm text-emerald-600">
                                  (-{elemento.descuento_pct}%)
                                </span>
                              </>
                            ) : (
                              new Intl.NumberFormat("es-CO", {
                                style: "currency",
                                currency: "COP",
                              }).format(elemento.precio)
                            )}
                          </td>

                          {/* <td className={`${tdClass}`}>{new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP" }).format(elemento.precio)}</td> */}
                          <td
                            className={`${tdClass} max-w-[150px] break-words whitespace-normal`}
                          >
                            {elemento.categoria}
                          </td>
                          <td className={`${tdClass}`}>{elemento.cantidad}</td>
                          <td
                            className={`${tdClass} max-w-[250px] break-words whitespace-normal `}
                          >
                            {elemento.descripcion}
                          </td>
                          <td className={`${tdClass}`}>
                            <button
                              className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white px-3 py-1 rounded-lg w-[90px] font-bold shadow-md transition"
                              onClick={() => startEdit(elemento)} //se le pasa exactamente el objeto al que se le dio click
                            >
                              {elemento.id === editingId ? "Editando" : "Editar"}
                            </button>

                            <button
                              className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white px-3 py-1 rounded-lg w-[90px] font-bold shadow-md transition mt-1"
                              onClick={() => deleteProducto(elemento)}
                            >
                              {" "}
                              Eliminar{" "}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </section>
      </main>
    </div>
  );
}
