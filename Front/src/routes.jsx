import { createBrowserRouter } from "react-router-dom";

import RutaProtegida from "./components/RutaProtegida/RutaProtegida"
import Admin from "./pages/Admin/Admin"
import AdminBoletas from "./pages/AdminBoletas/AdminBoletas"
import AdminUsuarios from "./pages/AdminUsuarios/AdminUsuarios"
import Boleta from "./pages/Boleta/Boleta"
import Carrito from "./pages/Carrito/Carrito"
import Catalogo from "./pages/Catalogo/Catalogo"
import Inicio from "./pages/Inicio/Inicio"
import Login from "./pages/Login/Login"
import MisCompras from "./pages/MisCompras/MisCompras"
import NoAutorizado from "./pages/NoAutorizado/NoAutorizado"
import NotFound from "./pages/NotFound/NotFound"
import Perfil from "./pages/Perfil/Perfil"
import Registro from "./pages/Registro/Registro"

export const routes = createBrowserRouter([
    // ----- Rutas públicas -----
    {
        path:'/',
        element:<Inicio/>
    },
    {
        path:'/Carrito',
        element:<Carrito/>
    },
    {
        path:'/Catalogo',
        element:<Catalogo/>
    },
    {
        path:'/Login',
        element:<Login/>
    },
    {
        path:'/Registro',
        element:<Registro/>
    },
    {
        path:'/NoAutorizado',
        element:<NoAutorizado/>
    },

    // ----- Rutas seguras: requieren sesión (cualquier rol) -----
    {
        path:'/Perfil',
        element:<RutaProtegida><Perfil/></RutaProtegida>
    },
    {
        path:'/Boleta',
        element:<RutaProtegida><Boleta/></RutaProtegida>
    },
    {
        path:'/MisCompras',
        element:<RutaProtegida><MisCompras/></RutaProtegida>
    },

    // ----- Rutas seguras: solo ADMIN -----
    {
        path:'/Admin',
        element:<RutaProtegida roles={["ADMIN"]}><Admin/></RutaProtegida>
    },
    {
        path:'/AdminBoletas',
        element:<RutaProtegida roles={["ADMIN"]}><AdminBoletas/></RutaProtegida>
    },
    {
        path:'/AdminUsuarios',
        element:<RutaProtegida roles={["ADMIN"]}><AdminUsuarios/></RutaProtegida>
    },

    // Cualquier otra dirección
    {
        path:'*',
        element:<NotFound/>
    }
])
