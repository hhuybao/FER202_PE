import React from 'react';
import PropTypes from 'prop-types';
import { Container, Navbar, Nav, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useBikeContext } from '../context/BikeContext';

const Layout = ({ children, user, setUser }) => {
  const { cartState } = useBikeContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const cartItemCount = cartState.items.reduce((total, item) => total + item.quantity, 0);

  if (!user) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/motorbikes">
            🏍️ Motorbike Shop
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/motorbikes">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/cart">
                Cart {cartItemCount > 0 && (
                  <Badge bg="danger" className="ms-1">{cartItemCount}</Badge>
                )}
              </Nav.Link>
            </Nav>
            <Nav>
              <Navbar.Text className="me-3">
                Welcome, <strong>{user.username}</strong>
              </Navbar.Text>
              <Nav.Link onClick={handleLogout}>
                Logout
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <main>{children}</main>
    </>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  user: PropTypes.shape({
    id: PropTypes.number,
    username: PropTypes.string,
    password: PropTypes.string,
  }),
  setUser: PropTypes.func,
};

export default Layout;
