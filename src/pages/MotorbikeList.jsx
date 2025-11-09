import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Form, InputGroup, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useBikeContext } from '../context/BikeContext';
import { getMotorbikes, updateMotorbikeStock } from '../api/api';

const MotorbikeList = () => {
  const { bikeState, bikeDispatch, cartDispatch } = useBikeContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('price-asc');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBikes = async () => {
      try {
        const bikes = await getMotorbikes();
        bikeDispatch({ type: 'SET_BIKES', payload: bikes });
      } catch (error) {
        console.error('Error fetching bikes:', error);
      }
    };
    fetchBikes();
  }, [bikeDispatch]);

  const handleAddToCart = async (bike) => {
    if (bike.stock <= 0) {
      alert('Out of stock!');
      return;
    }

    try {
      const newStock = bike.stock - 1;
      await updateMotorbikeStock(bike.id, newStock);
      
      cartDispatch({ type: 'ADD_TO_CART', payload: bike });
      bikeDispatch({ 
        type: 'UPDATE_BIKE_STOCK', 
        payload: { id: bike.id, stock: newStock } 
      });

      setSuccessMessage(`${bike.model} has been added to your cart.`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add to cart. Please try again.');
    }
  };

  const filteredAndSortedBikes = bikeState.bikes
    .filter(bike => 
      bike.model.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === 'price-asc') return a.price - b.price;
      if (sortOrder === 'price-desc') return b.price - a.price;
      if (sortOrder === 'low-high') return a.price - b.price;
      if (sortOrder === 'high-low') return b.price - a.price;
      return 0;
    });

  return (
    <Container className="py-4">
      <h1 className="text-center mb-4">Motorbike List</h1>

      {successMessage && (
        <Alert variant="success" className="text-center">
          {successMessage}
          <Button 
            variant="info" 
            size="sm" 
            className="ms-3"
            onClick={() => navigate('/cart')}
          >
            View Cart
          </Button>
        </Alert>
      )}

      <Row className="mb-4">
        <Col md={6}>
          <InputGroup>
            <InputGroup.Text>Search by model</InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Enter model name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={6}>
          <InputGroup>
            <InputGroup.Text>Sort by Price</InputGroup.Text>
            <Form.Select 
              value={sortOrder} 
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="price-asc">Sort by Price</option>
              <option value="low-high">Low to High</option>
              <option value="high-low">High to Low</option>
            </Form.Select>
          </InputGroup>
        </Col>
      </Row>

      <Row>
        {filteredAndSortedBikes.map((bike) => (
          <Col key={bike.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img 
                variant="top" 
                src={bike.image} 
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{bike.brand} {bike.model}</Card.Title>
                <Card.Text>
                  <strong>Year:</strong> {bike.year}<br />
                  <strong>Price:</strong> ${bike.price}<br />
                  <strong>Stock:</strong> {bike.stock}
                </Card.Text>
                <div className="mt-auto">
                  <Button 
                    variant="primary" 
                    className="w-100 mb-2"
                    onClick={() => navigate(`/motorbikes/${bike.id}`)}
                  >
                    View Details
                  </Button>
                  <Button 
                    variant="success" 
                    className="w-100"
                    onClick={() => handleAddToCart(bike)}
                    disabled={bike.stock <= 0}
                  >
                    {bike.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {filteredAndSortedBikes.length === 0 && (
        <Alert variant="info" className="text-center">
          No motorbikes found matching your search.
        </Alert>
      )}
    </Container>
  );
};

export default MotorbikeList;
