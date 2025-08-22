import { NavBar } from "../components/NavBar"
import { CategoriasPage } from "./CategoriasPage"

export const AdminMain = () => {
  return (
<div className="d-flex">
      <NavBar />
      <div className="flex-grow-1 p-4">
        {/* Aquí va el contenido principal */}
        <CategoriasPage />
      </div>
    </div>  )
}
