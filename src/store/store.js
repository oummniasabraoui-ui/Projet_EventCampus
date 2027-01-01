import { configureStore } from '@reduxjs/toolkit';
 
const vide = { liste: [], statut: 'succeeded', erreur: null };
 
export const store = configureStore({
  reducer: { evenements: (state = vide) => state },
});
