import React from "react";
import ProductList from './ProductList';

const Ofertas = () => {
    return (
        <div className="container">
            <h1 className="text-center text-white fs-2 mb-4">Ofertas</h1>
           {/* <ProductList category="clothes"/> */}
            <ProductList category="men's clothing" />
        </div>
    );
}

export default Ofertas;