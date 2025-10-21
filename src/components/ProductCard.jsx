import React from "react";
import { Card, Button } from "react-bootstrap";

const ProductCard = ({ product, agregarAlCarrito }) => {
    return (
        // arma card
        <Card className="h-100 d-flex flex-column border-primary border-3">
            <Card.Img
                variant="top"
                src={product.images}
                alt={product.title}
                className="card-img-top img-fluid"
                style={{ height: '300px', objectFit: 'cover' }}
            />

            <Card.Body className="d-flex flex-column">
                <Card.Title className="text-center">{product.title.slice(0, 30)}...</Card.Title>
                <Card.Text>
                    {product.description.slice(0, 80)}...
                </Card.Text>
                <Card.Text className="text-end fs-5">
                    <strong className="text-right">${product.price}</strong>
                </Card.Text>
                <Button variant="primary" onClick={() => agregarAlCarrito(product)}>
                    Comprar
                </Button>
            </Card.Body>
        </Card>
    );

};

export default ProductCard;