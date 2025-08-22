export const NavBar = () => {
  return (
    <div className="sidebar d-flex flex-column vh-100 p-3 text-white"
      style={{ backgroundColor: "#2f3c58" }}>
      <h4 className="mb-0">InventoryPro</h4>
      <small className="mb-4 text-muted">Panel de Administrador</small>

      <ul className="nav nav-pills flex-column">
        
        <li className="nav-item mb-2">
          <a href="#" className="nav-link active">
            📦 Gestión de Productos
          </a>
        </li>
        <li className="nav-item mb-2">
          <a href="#" className="nav-link text-white">
            🗂 Gestión de Categorías
          </a>
        </li>
        <li className="nav-item mb-2">
          <a href="#" className="nav-link text-white">
            👥 Usuarios
          </a>
        </li>
        <li className="nav-item mb-2">
          <a href="#" className="nav-link text-white">
            🧾 Pedidos
          </a>
        </li>
        <li className="nav-item mb-2">
          <a href="#" className="nav-link text-white">
            📑 Informes
          </a>
        </li>
        <li className="nav-item">
          <a href="#" className="nav-link text-white">
            ⚙️ Configuración
          </a>
        </li>
      </ul>
    </div>
  );
};
