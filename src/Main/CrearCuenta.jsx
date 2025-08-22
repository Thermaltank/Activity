import { Link } from "react-router-dom";

export const CrearCuenta = () => {
    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-secondary">
          <div className="card p-4 shadow" style={{ width: '100%', maxWidth: '400px' }}>
            <h3 className="text-center mb-4">Crear una Cuenta</h3>
            <form>
              <div className="mb-3">
                <label htmlFor="nombre" className="form-label">Nombre</label>
                <input type="text" className="form-control" id="nombre" placeholder="Ingresa tu nombre" />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Correo Electrónico</label>
                <input type="email" className="form-control" id="email" placeholder="Ingresa tu correo" />
              </div>
             
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Contraseña</label>
                <input type="password" className="form-control" id="password" placeholder="Crea una contraseña" />
              </div>
              <button type="submit" className="btn btn-primary w-100">Registrarse</button>
            </form>
            <div className="mt-3 text-center">
                <Link to="/login" className="d-block mt-2">¿Ya tienes cuenta? Inicia sesión</Link>
            </div>
          </div>
        </div>
      );
    }
