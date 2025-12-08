import React, { createContext, useState } from "react";
import swal from 'sweetalert2';

// crear el conexto
export const CartContext = createContext();

// proveedor del contexto
export const CartProvider = ({ children }) => {
    const [carrito, setCarrito] = useState([]);

    // agrego prod al carrito
    const agregarAlCarrito = (producto) => {
        setCarrito((prevCarrito) => {
            const existe = prevCarrito.find(item => item.id === producto.id);
            if (existe) {
                // si ya existe aumenta la cantidad
                return prevCarrito.map(item => 
                    item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
                );
            }
            // si no existe en el carrito lo agrego
            return [...prevCarrito, {...producto, cantidad: 1 }];
        });
    };

    // eliminar proc x id
    const eliminarDelCarrito = (id) => {
        setCarrito((prevCarrito) => prevCarrito.filter(item => item.id !== id));
        };

    const eliminarUnidadDelCarrito = (producto) => {
        setCarrito((prevCarrito) => {
            const existe = prevCarrito.find(item => item.id === producto.id);
            if (existe) {
                
                // si existe resta una unidad
                return prevCarrito.map(item => 
                    item.id === producto.id ? { ...item, cantidad: item.cantidad - 1 } : item
                    
                );
                
            }
            // si no existe en el carrito lo agrego
            return [...prevCarrito, {...producto, cantidad: 1 }];
        });
    };


    // vaciar carrito
    const vaciarCarrito = () => {
        //setCarrito([]);

        swal.fire({
            title: "Estas seguro/a que quieres vaciar el carrito?",
            text: "No podras revertirlo!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Si, vaciarlo!",
            cancelButtonText: "Cancelar"
            }).then((result) => {
                if (result.isConfirmed) {
                    
                    swal.fire({
                        title: "Vacio!",
                        text: "Tu carrito quedo vacio!",
                        icon: "success"
                        });
                        setCarrito([]);
                };
            })
    };

    return (
        <CartContext.Provider
            value={{
                carrito,
                setCarrito,
                agregarAlCarrito,
                eliminarDelCarrito,
                eliminarUnidadDelCarrito,
                vaciarCarrito
            }}
        >
            {children}
        </CartContext.Provider>
    );

}