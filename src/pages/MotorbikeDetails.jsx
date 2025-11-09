import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Button, Row, Col, Alert } from 'react-bootstrap';
import { getMotorbikeById } from '../api/api';

const MotorbikeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bike, setBike] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBike = async () => {
      try {
        const data = await getMotorbikeById(id);
        console.log('Fetched bike data:', data); // Debug log
        
        // Check if bike exists
        if (!data || Object.keys(data).length === 0 || !data.id) {
          console.log('Bike not found, redirecting to 404'); // Debug log
          navigate('/404', { replace: true });
          return;
        }
        
        setBike(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching bike details:', err);
        console.log('Error occurred, redirecting to 404'); // Debug log
        // Redirect to 404 page on error (including 404 from server)
        navigate('/404', { replace: true });
      }
    };
    fetchBike();
  }, [id, navigate]);

  if (loading) {
    return (
      <Container className="py-5">
        <Alert variant="info" className="text-center">
          Loading...
        </Alert>
      </Container>
    );
  }

  if (!bike) {
    return null; // Will redirect to 404
  }

  return (
    <Container className="py-5">
      <Button 
        variant="secondary" 
        className="mb-4"
        onClick={() => navigate('/motorbikes')}
      >
        ← Back to List
      </Button>

      <Row>
        <Col md={6}>
          <Card>
            <Card.Img 
              variant="top" 
              src={bike.image} 
              alt={bike.model}
              style={{ height: '400px', objectFit: 'cover' }}
            />
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title as="h1">{bike.brand} {bike.model}</Card.Title>
              <hr />
              <Card.Text>
                <p><strong>Year:</strong> {bike.year}</p>
                <p><strong>Price:</strong> ${bike.price}</p>
                <p><strong>Stock Available:</strong> {bike.stock}</p>
                <p><strong>Description:</strong></p>
                <p>{bike.description}</p>
              </Card.Text>
              <Button 
                variant="success" 
                size="lg" 
                className="w-100"
                onClick={() => navigate('/motorbikes')}
              >
                Back to Shopping
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default MotorbikeDetails;
