import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../services/evenementService';

// Comme au TP7 : en cas d'échec, on rejette avec un message lisible
const avecErreur = (fn) => async (arg, thunkAPI) => {
  try {
    return await fn(arg);
  } catch (e) {
    return thunkAPI.rejectWithValue(e.message);
  }
};

export const chargerEvenements = createAsyncThunk('evenements/charger',
  avecErreur(() => api.getEvenements()));
export const ajouterEvenement = createAsyncThunk('evenements/ajouter',
  avecErreur((donnees) => api.creerEvenement(donnees)));
export const modifierEvenement = createAsyncThunk('evenements/modifier',
  avecErreur(({ id, donnees, userId }) => api.modifierEvenement(id, donnees, userId)));
export const supprimerEvenement = createAsyncThunk('evenements/supprimer',
  avecErreur(async ({ id, userId }) => {
    await api.supprimerEvenement(id, userId);
    return id;
  }));
export const sInscrire = createAsyncThunk('evenements/inscrire',
  avecErreur(({ id, participant }) => api.inscrireParticipant(id, participant)));
export const seDesinscrire = createAsyncThunk('evenements/desinscrire',
  avecErreur(({ id, userId }) => api.desinscrireParticipant(id, userId)));

const remplacer = (state, action) => {
  const i = state.liste.findIndex((e) => e.id === action.payload.id);
  if (i !== -1) state.liste[i] = action.payload;
};

const evenementsSlice = createSlice({
  name: 'evenements',
  initialState: { liste: [], statut: 'idle', erreur: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(chargerEvenements.pending, (state) => { state.statut = 'loading'; state.erreur = null; })
      .addCase(chargerEvenements.fulfilled, (state, action) => {
        state.statut = 'succeeded';
        state.liste = action.payload;
      })
      .addCase(chargerEvenements.rejected, (state, action) => {
        state.statut = 'failed';
        state.erreur = action.payload;
      })
      .addCase(ajouterEvenement.fulfilled, (state, action) => { state.liste.push(action.payload); })
      .addCase(modifierEvenement.fulfilled, remplacer)
      .addCase(sInscrire.fulfilled, remplacer)
      .addCase(seDesinscrire.fulfilled, remplacer)
      .addCase(supprimerEvenement.fulfilled, (state, action) => {
        state.liste = state.liste.filter((e) => e.id !== action.payload);
      });
  },
});

export default evenementsSlice.reducer;