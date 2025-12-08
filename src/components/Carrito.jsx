import React, { useContext, useEffect, useState } from "react";
import { Container, Table, Button } from "react-bootstrap";
import { CartContext } from "./CartContext";
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';
import ProductCard from './ProductCard';
import miImagenCarr from './shopping_15483291.png' // Importa la imagen

import { Link } from 'react-router-dom';
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import Image from 'react-bootstrap/Image';
import { width } from "@fortawesome/free-brands-svg-icons/fa11ty";


const Carrito = () => {
    const { carrito, setCarrito } = useContext(CartContext);
    
    const eliminarDelCarrito = (id) => {
        setCarrito(prev => prev.filter(producto => producto.id !== id));
    }

    const total = carrito.reduce((acc, item) => acc + Number(item.price) * item.cantidad, 0);
    
    const { agregarAlCarrito } = useContext(CartContext);
    const { eliminarUnidadDelCarrito } = useContext(CartContext);
    const { vaciarCarrito }  = useContext(CartContext);
    //const [item, setItem] = useState([]);
    
    if (carrito.length === 0) {
        return (
            <Container className="mt-4" style = {{height:"100vh"}}>
                <h3 className="text-center text-white fs-2 mb-4">Tu carrito está vacio</h3>
                
            </Container>
        );
    }

return (
    <Container className="mt-4" style = {{height:"100vh"}}>
        <h2 className="text-center text-white fs-2 mb-4">Productos en Tu Carrito de Compras</h2>

        <div className="text-end"> 
            <OverlayTrigger
                overlay={
                    <Tooltip id={`tooltip-top`}>
                        Vaciar el carrito.
                    </Tooltip>
                }
            >
                <Button
                    //className="me-2"
                    //variant="success"
                    size="sm"
                    variant="danger"
                    //onClick={() => item.cantidad++}
                    //onClick={() => agregarAlCarrito(item)}
                    
                    onClick={() => vaciarCarrito() }
                >
                    {/*<i class="fa-solid fa-plus"></i>*/}
                    <Image src={miImagenCarr} alt="" style={{width:"1.5rem"}}></Image>

                    
            
                </Button>
            </OverlayTrigger>

            </div>
        
        <Table striped bordered hover responsive className="mt-3">
            <thead className="table-dark">
                <tr className="text-center">
                    <th>Producto</th>
                    <th>Precio Unitario</th>
                    <th>Cantidad</th>
                    <th>Total</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {carrito.map((item) => (
                    <tr key={item.id}>
                        <td>{item.title}</td>
                        <td className="text-end">${Number(item.price).toFixed(2)}</td>
                        <td className="text-end">{item.cantidad}</td>
                        <td className="text-end">${(Number(item.price) * item.cantidad).toFixed(2)}</td>
                        <td className="text-center">
                            <OverlayTrigger
                                overlay={
                                    <Tooltip id={`tooltip-top`}>
                                        Agregar otra unidad del producto al carrito.
                                    </Tooltip>
                                }
                            >
                            <Button
                                className="me-2"
                                variant="success"
                                size="sm"
                                //onClick={() => item.cantidad++}
                                onClick={() => agregarAlCarrito(item)}
                            >
                                <i class="fa-solid fa-plus"></i>
                            </Button>
                            </OverlayTrigger>

                            <OverlayTrigger
                                overlay={
                                    <Tooltip id={`tooltip-top`}>
                                        Quitar unidad del producto del carrito.
                                    </Tooltip>
                                }
                            >
                            <Button
                                variant="danger"
                                size="sm"
                                //onClick={() => eliminarDelCarrito(item.id)}
                                onClick={() => { if (item.cantidad === 1) { eliminarDelCarrito(item.id) }
                                                else 
                                                { eliminarUnidadDelCarrito(item) }
                                            }
                                        }
                                                    
                                
                            >
                                
                                <i class="fa-regular fa-trash-can"></i>
                            </Button>
                            
                            </OverlayTrigger>

                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
        
        <h4 className="text-end text text-white fst-italic">Total a pagar: ${total.toFixed(2)}</h4>
    </Container>
 
);
};

export default Carrito;