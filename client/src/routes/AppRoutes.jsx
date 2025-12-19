import {Routes, Route} from 'react-router-dom'
import Register from '../Pages/Register'
import Login from '../Pages/Login'
import Dashboard from '../Pages/Dashboard'
import RutaPrivada from './RutaPrivada'
import GestionProductos from '../Pages/GestionProductos'
import GestionProductos2 from '../Pages/GestionProductos2'
import GestionUsuarios from '../Pages/GestionUsuarios'

export default function AppRoutes() {
    return (
        <Routes>
            <Route path='/' element={<Login/>} />
            <Route path='/register' element={<Register/>} />
            <Route 
                path="/dashboard" 
                element={
                <RutaPrivada>
                    <Dashboard />
                </RutaPrivada>
                   } 
                />
            <Route 
                path='/gestionproductos'
                element={
                    <RutaPrivada>
                        <GestionProductos/>
                    </RutaPrivada>
                }/>
            <Route path='/gestionusuarios' element={
                <RutaPrivada>
                    <GestionUsuarios/>
                </RutaPrivada>
                }/>
        </Routes>
    )
}