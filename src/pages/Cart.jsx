import React from 'react';
import { Container, Table, Button, Form, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useBikeContext } from '../context/BikeContext';
import { updateMotorbikeStock } from '../api/api';

const Cart = () => {
  const { cartState, cartDispatch, bikeState, bikeDispatch } = useBikeContext();
  const navigate = useNavigate();

  const handleQuantityChange = async (item, newQuantity) => {
    if (newQuantity < 1) return;

    const bike = bikeState.bikes.find(b => b.id === item.id);
    if (!bike) return;

    const quantityDifference = newQuantity - item.quantity;
    const newStock = bike.stock - quantityDifference;

    if (newStock < 0) {
      alert('Not enough stock available!');
      return;
    }

    try {
      await updateMotorbikeStock(item.id, newStock);
      
      cartDispatch({
        type: 'UPDATE_QUANTITY',
        payload: { id: item.id, quantity: newQuantity },
      });

      bikeDispatch({
        type: 'UPDATE_BIKE_STOCK',
        payload: { id: item.id, stock: newStock },
      });
    } catch (error) {
      console.error('Error updating quantity:', error);
      alert('Failed to update quantity. Please try again.');
    }
  };

  const handleRemove = async (item) => {
    const bike = bikeState.bikes.find(b => b.id === item.id);
    if (!bike) return;

    try {
      const restoredStock = bike.stock + item.quantity;
      await updateMotorbikeStock(item.id, restoredStock);

      cartDispatch({ type: 'REMOVE_FROM_CART', payload: item.id });
      bikeDispatch({
        type: 'UPDATE_BIKE_STOCK',
        payload: { id: item.id, stock: restoredStock },
      });
    } catch (error) {
      console.error('Error removing from cart:', error);
      alert('Failed to remove item. Please try again.');
    }
  };

  const calculateTotal = () => {
    return cartState.items.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  };

  const handleCheckout = () => {
    alert('Checkout feature coming soon!');
  };

  if (cartState.items.length === 0) {
    return (
      <Container className="py-5">
        <h1 className="text-center mb-4">Your Cart</h1>
        <Alert variant="info" className="text-center">
          <p>Your cart is empty.</p>
          <Button variant="primary" onClick={() => navigate('/motorbikes')}>
            Continue Shopping
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="text-center mb-4">Your Cart</h1>
      
      <Button 
        variant="secondary" 
        className="mb-3"
        onClick={() => navigate('/motorbikes')}
      >
        ← Continue Shopping
      </Button>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Model</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cartState.items.map((item) => (
            <tr key={item.id}>
              <td>{item.brand} {item.model}</td>
              <td>${item.price}</td>
              <td>
                <Form.Control
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => handleQuantityChange(item, parseInt(e.target.value))}
                  style={{ width: '80px' }}
                />
              </td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
              <td>
                <Button 
                  variant="danger" 
                  size="sm"
                  onClick={() => handleRemove(item)}
                >
                  Remove
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <div className="d-flex justify-content-end align-items-center">
        <h3 className="me-4">Total: ${calculateTotal().toFixed(2)}</h3>
        <Button 
          variant="success" 
          size="lg"
          onClick={handleCheckout}
        >
          Checkout
        </Button>
      </div>
    </Container>
  );
};

export default Cart;
