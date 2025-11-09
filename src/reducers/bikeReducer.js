export const bikeReducer = (state, action) => {
  switch (action.type) {
    case 'SET_BIKES':
      return {
        ...state,
        bikes: action.payload,
      };
    
    case 'UPDATE_BIKE_STOCK':
      return {
        ...state,
        bikes: state.bikes.map(bike =>
          bike.id === action.payload.id
            ? { ...bike, stock: action.payload.stock }
            : bike
        ),
      };
    
    default:
      return state;
  }
};
