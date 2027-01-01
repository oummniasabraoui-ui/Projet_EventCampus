export const CATEGORIES = ['Conférence', 'Autre'];
export const VILLES = [{ nom: 'Casablanca', lat: 33.57, lon: -7.59 }];
export const formatDate = (iso) => iso.replace('T', ' à ').slice(0, -3);
