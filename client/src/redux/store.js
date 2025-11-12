import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';
import cartReducer from './cartSlice';
import screenWidthReducer from './screenWidthSlice';

const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
    screenWidth: screenWidthReducer,
  }
});

export default store;
