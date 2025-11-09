import React, { createContext, useReducer, useContext } from 'react';
import PropTypes from 'prop-types';
import { bikeReducer } from '../reducers/bikeReducer';
import { cartReducer } from '../reducers/cartReducer';

const BikeContext = createContext();

const initialBikeState = {
  bikes: [],
};

const initialCartState = {
  items: [],
};

export const BikeProvider = ({ children }) => {
  const [bikeState, bikeDispatch] = useReducer(bikeReducer, initialBikeState);
  const [cartState, cartDispatch] = useReducer(cartReducer, initialCartState);

  return (
    <BikeContext.Provider value={{ bikeState, bikeDispatch, cartState, cartDispatch }}>
      {children}
    </BikeContext.Provider>
  );
};

BikeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useBikeContext = () => {
  const context = useContext(BikeContext);
  if (!context) {
    throw new Error('useBikeContext must be used within a BikeProvider');
  }
  return context;
};
