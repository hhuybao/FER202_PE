import axios from 'axios';

const API_URL = 'http://localhost:3001';

export const loginUser = async (username, password) => {
  try {
    const response = await axios.get(`${API_URL}/users`);
    const user = response.data.find(
      u => u.username === username && u.password === password
    );
    return user;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

export const getMotorbikes = async () => {
  try {
    const response = await axios.get(`${API_URL}/motorbikes`);
    return response.data;
  } catch (error) {
    console.error('Error fetching motorbikes:', error);
    throw error;
  }
};

export const getMotorbikeById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/motorbikes/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching motorbike:', error);
    throw error;
  }
};

export const updateMotorbikeStock = async (id, stock) => {
  try {
    const response = await axios.patch(`${API_URL}/motorbikes/${id}`, { stock });
    return response.data;
  } catch (error) {
    console.error('Error updating stock:', error);
    throw error;
  }
};
