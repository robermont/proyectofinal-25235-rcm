import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import miImagen from './react.svg' // Importa la imagen

const Header = () => {
    return(
        <Navbar bg="primary" variant="dark" expand="lg" className="mb-4">
            <Container>
                <Navbar.Brand as={Link} to="/" className="d-flex align-items-center text-white fs-5 fw-semibold">
                       <img
                        //src="https://via.placeholder.com/40"
                        //alt="Logo"
                        //src="./src/components/react.svg"
                        src={miImagen}
                        className="d-inline-block align-top me-2"
                    />
                    <span>Compras Web - Tu Shopping Online</span>
                </Navbar.Brand>

                <Nav className="ms-auto align-items-center fs-5 fw-semibold">
                    <Nav.Link as={Link} to="/" className="me-3 text-white">Home</Nav.Link>
                    <Nav.Link as={Link} to="/ofertas" className="me-3 text-white">Ofertas</Nav.Link>
                    <Nav.Link as={Link} to="/infaltables" className="me-3 text-white">Infaltables</Nav.Link>

                    <div className="d-flex align-items-center">
                        <Button variant="outline-light" as={Link} to="/administracion" className="me-2">
                            Administración
                        </Button>
                        <Link to="/carrito" className="text-white">
                            <FontAwesomeIcon icon={faShoppingCart} size="lg"/>
                        </Link>
                    </div>
                </Nav>
            </Container>
        </Navbar>
    );
}

export default Header;