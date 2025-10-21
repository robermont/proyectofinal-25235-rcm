import React from "react";
import ProductList from './ProductList';

const Home = () => {
    return (
        <div className="container">
            <h1 className="text-center text-white fs-2 mb-4">Todos los productos de nuestra tienda</h1>
            <ProductList/>
        </div>
    );
}

export default Home;