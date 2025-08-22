
import { Route, Routes } from "react-router-dom"
import { Index } from "../Main/Index"
import { AdminMain } from "../Admin/AdminMain"
import { Login } from "../Main/Login"
import { CrearCuenta } from "../Main/CrearCuenta"
import { Recovery } from "../Main/Recovery"

export const MainRoute = () => {
  return (
    <>
    
    <Routes>


            <Route path="/" element={<Index/>} />
            <Route path="/admin" element={<AdminMain/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/crearcuenta" element={<CrearCuenta/>} />
            <Route path="/recuperar" element={<Recovery/>} />

        </Routes>
    
    
    </>
  )
}
