import React from "react";
import ProductList from './ProductList';

const Infaltables = () => {
    return (
        <div className="container">
            <h1 className="text-center text-white fs-2 mb-4">Infaltables</h1>
            {/* <ProductList category="clothes"/> */}
            <ProductList category="jewelery" />
        </div>
    );
}

export default Infaltables;