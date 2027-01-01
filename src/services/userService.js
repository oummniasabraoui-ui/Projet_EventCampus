import * as Crypto from 'expo-crypto';
import { sauver, lire, effacer } from './stockage';
 
const hacher = (email, motDePasse) =>
  Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, email + motDePasse);
 
const sansHash = ({ mdpHash, ...user }) => user;
 
export async function inscrire({ prenom, nom, email, motDePasse }) {
  const users = await lire('users', []);
  const mail = email.trim().toLowerCase();
  if (users.some((u) => u.email === mail)) throw new Error('Un compte existe déjà avec cet email.');
  const user = {
    id: Date.now().toString(),
    prenom: prenom.trim(),
    nom: nom.trim(),
    email: mail,
    mdpHash: await hacher(mail, motDePasse),
  };
  await sauver('users', [...users, user]);
  await sauver('session', user.id);
  return sansHash(user);
}
 
export async function connecter(email, motDePasse) {
  const users = await lire('users', []);
  const mail = email.trim().toLowerCase();
  const hash = await hacher(mail, motDePasse);
  const user = users.find((u) => u.email === mail && u.mdpHash === hash);
  if (!user) throw new Error('Email ou mot de passe incorrect.');
  await sauver('session', user.id);
  return sansHash(user);
}
 
export async function lireSession() {
  const id = await lire('session');
  const users = await lire('users', []);
  const user = users.find((u) => u.id === id);
  return user ? sansHash(user) : null;
}
 
export const deconnecter = () => effacer('session');
