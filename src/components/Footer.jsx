import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
// import 'font-awesome/css/font-awesome.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import {  } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {

    const footerStyle = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    zIndex: 1000,
    
    }

    return(
        <footer className="bg-primary text-white text-center py-1 mt-5 " style={footerStyle}>
            <Container>
                <Row>
                    <Col md={6}>
                        <p className="mb-0">Mercado Web - Tu Shopping Online</p>
                        <p className="mb-0">Avenida Rivadavia 1234, CABA</p>
                    </Col>
                    <Col md={6}>
                        <div>
                            <a href="#" className="text-white me-3 fs-4">
                                <FontAwesomeIcon icon={faFacebook} />
                            {/*     <i className="fa faFacebook fa-2x"></i> */}
                            </a>
                            <a href="#" className="text-white me-3 fs-4">
                                <FontAwesomeIcon icon={faTwitter} />
                            {/*    <i className="fa fa-twitter fa-2x"></i> */}
                            </a>
                            <a href="#" className="text-white me-3 fs-4">
                                <FontAwesomeIcon icon={faInstagram} />
                            {/*    <i className="fa fa-instagram fa-2x"></i> */}
                            </a>
                        </div>
                    </Col>
                </Row>
            </Container>
        </footer>
    );

}

export default Footer;