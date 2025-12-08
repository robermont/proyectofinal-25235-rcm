import React, { useEffect, useState} from "react";
import { Table, Button, Form, Modal } from "react-bootstrap";
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';
import swal from 'sweetalert2';


const API_URL="https://68fe32c57c700772bb131872.mockapi.io/productos";

const CrudProductos = () => {
    const [productos, setProductos] = useState([]);
    const [show, setShow] = useState(false);
    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        stock: "",
        image: "",
        });

    const [editId, setEditId] = useState(null);

    // fetch para obtener los prodcutos de la mockapi
    const getProductos = () => {
        fetch(API_URL)
            .then((res) => res.json())
            .then((data) => setProductos(data))
            .catch((error) => console.error("Error al obtener productos:", error));
            
    };

    // cerrar el form modal de los prod
    const handleClose = () => {
        setShow(false);
        setForm({ title: "", description: "", price: "", stock: "", image: ""});
        setEditId(null);
    };

    //abrir el form modal
    const handleShow = (producto) => {
        setShow(true);
        if(producto) {
            setForm({
                ...producto,
                price: Number(producto.price),
                stock: Number(producto.stock),
            });
            setEditId(producto.id);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const productData = {
            ...form,
            price: Number(form.price),
            stock: Number(form.stock),
        };
    

    const method = editId ? "PUT" : "POST";
    const url = editId ? `${API_URL}/${editId}` : API_URL;

    fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
    })
        .then((res) => {
            if(!res.ok) throw new Error("Error al guardar el producto");
            return res.json();
        })
        .then(() => {
            handleClose();
            getProductos();
        })
        .catch((error) => console.error("Error:", error));

    };
    
    // eliminar
    const eliminarProducto = (id) => {
       // if (!window.confirm("¿Seguro que quiere eliminar este prodcuto?")) return;
        swal.fire({
            title: "Estas seguro/a de borrar el producto?",
            text: "No podras revertirlo!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Si, borralo!",
            cancelButtonText: "Cancelar"
        }).then((result) => {
                if (result.isConfirmed) {
                    fetch(`${API_URL}/${id}`, { method: "DELETE"})
                        .then((res) => {
                            if (!res.ok) throw new Error("Error al eliminar el producto");
                            getProductos();
                        })
                    .catch((error) => console.error("Error:", error));

        swal.fire({
            title: "Borrado!",
            text: "Tu producto fue borrado del inventario.",
            icon: "success"
        });
  }
});

       /* fetch(`${API_URL}/${id}`, { method: "DELETE"})
            .then((res) => {
                if (!res.ok) throw new Error("Error al eliminar el producto");
                getProductos();
            })
            .catch((error) => console.error("Error:", error));
        */
    };

    // cargar los productos
    useEffect(() => {
        getProductos();
    }, []);

    return (
        <div className="container mt-4 mb-4 pb-4">
            <h2 className="text-center text-white fs-2 mb-4">Gestión del Inventario de la Tienda</h2>
            <Button className="mb-3" onClick={() => handleShow()}>
                Agregar Producto
            </Button>

            <Table striped bordered hover>
                <thead className="table-dark">
                    <tr className="text-center">
                        
                        <th>Título</th>
                        <th>Descipción</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Imagen</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody class="align-middle">
                    {productos.map((prod) => (
                        <tr key={prod.id}>
                            <td>{prod.title}</td>
                            <td>{prod.description}</td>
                            <td className="text-end">${Number(prod.price).toFixed(2)}</td>
                            <td className="text-end">{prod.stock}</td>
                            <td className="text-center">
                                {prod.image?.startsWith("http") ? ( 
                                    <img    
                                        src={prod.image}
                                        alt={prod.title} 
                                        width={50}
                                        height={50}
                                        style={{ objectFit: "cover" }}
                                    />
                                ) : (
                                    <span>{prod.image}</span>
                                )}
                            </td>
                            <td className="text-center">
                                
                            <OverlayTrigger
                                overlay={
                                    <Tooltip id={`tooltip-top`}>
                                        Modificar producto del inventario.
                                    </Tooltip>
                                }
                            >
                                <Button 
                                    className="me-2"
                                    size="sm"
                                    variant="warning"
                                    onClick={() => handleShow(prod)}
                                >
                                    <i class="fa-regular fa-pen-to-square"></i>
                                </Button>
                            </OverlayTrigger>
                                
                            <OverlayTrigger
                                overlay={
                                    <Tooltip id={`tooltip-top`}>
                                        Borrar producto del inventario.
                                    </Tooltip>
                                }
                            >
                                <Button
                                    size="sm"
                                    variant="danger"
                                    onClick={() => eliminarProducto(prod.id)}
                                >
                                    <i class="fa-regular fa-trash-can"></i>
                                </Button>
                            </OverlayTrigger>
                                
                            </td>
                        </tr>

                    ))}
                </tbody>
            </Table>

            {/* Modal de agregar / editar */}
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>{editId ? "Editar" : "Agregar"} Producto</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-2">
                            <Form.Label>Título</Form.Label>
                            <Form.Control
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-2">
                            <Form.Label>Descripción</Form.Label>
                            <Form.Control
                                value={form.description}
                                onChange={(e) =>
                                    setForm({ ...form, description: e.target.value })}
                                    required
                            />

                        </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Precio</Form.Label>
                                <Form.Control
                                    type="number"
                                    value={form.price}
                                    onChange={(e) =>
                                        setForm({ ...form, price: Number(e.target.value) })}
                                        required
                                />
                            </Form.Group>

                        <Form.Group className="mb-2">
                            <Form.Label>Stock</Form.Label>
                            <Form.Control
                                type="number"
                                value={form.stock}
                                onChange={(e) =>
                                    setForm({ ...form, stock: Number(e.target.value) })}
                                    required
                            />
                        </Form.Group>

                        <Form.Group className="mb-2">
                            <Form.Label>Imagen (URL)</Form.Label>
                            <Form.Control
                                value={form.image}
                                onChange={(e) => setForm({ ...form, image: e.target.value })}
                                required
                            />
                        </Form.Group>

                        <Button type="submit" className="mt-2">
                            Guardar
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </div>
    );
};

export default CrudProductos;