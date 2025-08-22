import { Link } from "react-router-dom";

export const Login = () => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-secondary">
      <div className="card p-4 shadow" style={{ width: '100%', maxWidth: '400px' }}>
        <h3 className="text-center mb-4">Iniciar Sesión</h3>
        <form>
          <div className="mb-3">
            <label htmlFor="usuario" className="form-label">Usuario</label>
            <input type="text" className="form-control" id="usuario" placeholder="Ingresa tu usuario" />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Contraseña</label>
            <input type="password" className="form-control" id="password" placeholder="Ingresa tu contraseña" />
          </div>
          <button type="submit" className="btn btn-primary w-100">Entrar</button>
        </form>
        <div className="mt-3 text-center">
          <Link to="/recuperar" className="d-block">¿Olvidaste tu contraseña?</Link>
          <Link to="/crearcuenta" className="d-block mt-2">¿No tienes cuenta? Crea una</Link>
        </div>
      </div>
    </div>
  );
}
