import { create } from 'zustand';

export const AUCUN_FAVORI = [];

export const useFavorisStore = create(() => ({
  favoris: {},
  basculerFavori: () => {},
}));
