import { useState } from 'react';
import { Badge, Button, Form, Modal, Table } from 'react-bootstrap';

export const CategoriasPage = () => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [form, setForm] = useState({ nombre: '', categoria: '', precio: '', stock: '' });
    const [editIndex, setEditIndex] = useState(null);
    const [showModal, setShowModal] = useState(false);  // Estado para manejar la visibilidad del modal
    
    // Maneja el cambio de los campos del formulario
    const handleChange = (e) => {
      const { name, value } = e.target;
      setForm({ ...form, [name]: value });
    };
    
    // Maneja la adición o actualización de productos
    const handleAddOrUpdate = () => {
      if (editIndex !== null) {
        const updated = [...products];
        updated[editIndex] = { ...updated[editIndex], ...form, stock: Number(form.stock), precio: Number(form.precio) };
        setProducts(updated);
        setEditIndex(null);
      } else {
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        setProducts([
          ...products,
          {
            id: newId.toString().padStart(3, '0'),
            ...form,
            stock: Number(form.stock),
            precio: Number(form.precio),
          },
        ]);
      }
      setForm({ nombre: '', categoria: '', precio: '', stock: '' });
      setShowModal(false);  // Cerrar el modal después de agregar o actualizar
    };
  
    // Maneja la edición de un producto
    const handleEdit = (index) => {
      setForm(products[index]);
      setEditIndex(index);
      setShowModal(true);  // Abrir el modal para editar
    };
    
    // Maneja la eliminación de un producto
    const handleDelete = (index) => {
      const updated = [...products];
      updated.splice(index, 1);
      setProducts(updated.map((p, i) => ({ ...p, id: (i + 1).toString().padStart(3, '0') })));
    };
    
    // Función para determinar el estado del stock
    const getEstado = (stock) => {
      if (stock === 0) return <Badge bg="danger">Sin stock</Badge>;
      if (stock <= 3) return <Badge bg="warning" text="dark">Bajo</Badge>;
      return <Badge bg="success">Normal</Badge>;
    };
    
    // Filtro de productos por nombre
    const filtered = products.filter(p =>
      p.nombre.toLowerCase().includes(search.toLowerCase())
    );
  
    return (
      <div className="p-4">
        <h3>Gestión de Productos</h3>
        
        {/* Barra de búsqueda */}
        <Form.Control
          type="text"
          placeholder="Buscar productos..."
          className="my-3"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        
        {/* Botón para agregar un nuevo producto */}
        <Button onClick={() => { setForm({ nombre: '', categoria: '', precio: '', stock: '' }); setEditIndex(null); setShowModal(true); }} variant="primary" className="mb-3">
          Agregar Producto
        </Button>
  
        {/* Tabla de productos */}
        <Table bordered hover responsive>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product, i) => (
              <tr key={i}>
                <td>{product.id}</td>
                <td>{product.nombre}</td>
                <td>{product.categoria}</td>
                <td>${product.precio.toFixed(2)}</td>
                <td>{product.stock}</td>
                <td>{getEstado(product.stock)}</td>
                <td>
                  <Button size="sm" variant="primary" onClick={() => handleEdit(i)} className="me-2">Editar</Button>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(i)}>Eliminar</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
  
        {/* Modal para agregar o editar producto */}
        <Modal show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>{editIndex !== null ? 'Editar Producto' : 'Nuevo Producto'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Control
                name="nombre"
                placeholder="Nombre"
                value={form.nombre}
                onChange={handleChange}
              />
              <br />
              <Form.Control
                name="categoria"
                placeholder="Categoría"
                value={form.categoria}
                onChange={handleChange}
              />
              <br />
              <Form.Control
                name="precio"
                placeholder="Precio"
                type="number"
                value={form.precio}
                onChange={handleChange}
              />
              <br />
              <Form.Control
                name="stock"
                placeholder="Stock"
                type="number"
                value={form.stock}
                onChange={handleChange}
              />
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancelar
            </Button>
            <Button variant="success" onClick={handleAddOrUpdate}>
              {editIndex !== null ? 'Actualizar' : 'Agregar'}
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    );
  };
