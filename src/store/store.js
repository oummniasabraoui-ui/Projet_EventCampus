import { configureStore } from '@reduxjs/toolkit';
import evenementsReducer from './evenementsSlice';

export const store = configureStore({
  reducer: { evenements: evenementsReducer },
});
