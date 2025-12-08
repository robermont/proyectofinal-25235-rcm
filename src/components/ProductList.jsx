import React, { useContext, useEffect, useState} from 'react';
import { Row, Col, Form, Button} from 'react-bootstrap';
import ProductCard from './ProductCard';
import { CartContext } from './CartContext';


const ProductList = ({ category = null}) => {
    const [products, setProducts] = useState([]);
    //const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    //const [minPrice, setMinPrice] = useState('');
    //const [maxPrice, setMaxPrice] = useState('');
    const { agregarAlCarrito } = useContext(CartContext);

    useEffect(() => 
    {
        //let url = 'https://fakestoreapi.com/products';
        //let url = 'https://api.escuelajs.co/api/v1/products';
        let url = 'https://68fe32c57c700772bb131872.mockapi.io/productos';
        if (category)
        {
            //url = 'https://fakestoreapi.com/products/category/' + category;
            //alert(url);
            //url = 'https://api.escuelajs.co/api/v1/products/?categorySlug=' + category;
            url = `https://fakestoreapi.com/products/category/${category}`;
            //alert(category);
        }
        fetch(url)
        .then((response) => response.json())
        .then((data) => {
            setProducts(data);
            setLoading(false);
        })
        .catch((error) => {
            console.error('Error fetching data:', error);
            setLoading(false);
        });
        }, [category]);

        if (loading) {
            return <div>Loading...</div>;
        }


 
        return (
            <Row>
                {products.map((product) => (
                    <Col md={4} key={product.id} className="mb-4">
                        <ProductCard product={product} agregarAlCarrito={agregarAlCarrito}/>
                    </Col>
                ))}
            </Row>
        );


    };

export default ProductList;