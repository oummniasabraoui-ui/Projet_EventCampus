import AsyncStorage from '@react-native-async-storage/async-storage';
 
export async function sauver(cle, valeur) {
  try {
    await AsyncStorage.setItem(cle, JSON.stringify(valeur));
  } catch (e) {
    console.log('Écriture impossible :', e.message);
    throw new Error("Impossible d'enregistrer les données."); // l'écran affiche le message
  }
}
 
export async function lire(cle, valeurParDefaut = null) {
  try {
    const texte = await AsyncStorage.getItem(cle);
    return texte !== null ? JSON.parse(texte) : valeurParDefaut;
  } catch (e) {
    return valeurParDefaut;
  }
}
 
export async function effacer(cle) {
  await AsyncStorage.removeItem(cle);
}
