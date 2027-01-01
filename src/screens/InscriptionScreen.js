import { useState } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import Champ from '../components/Champ';
import Bouton from '../components/Bouton';
import { COULEURS } from '../utils/theme';
 
const EMAIL = /^\S+@\S+\.\S+$/;
 
export default function InscriptionScreen() {
  const { inscrire } = useAuth();
  // Un seul objet pour tous les champs
  const [f, setF] = useState({ prenom: '', nom: '', email: '', motDePasse: '', confirmation: '' });
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);
  const changer = (cle) => (valeur) => setF((ancien) => ({ ...ancien, [cle]: valeur }));
 
  const verifier = () => {
    if (!f.prenom.trim() || !f.nom.trim()) return 'Le prénom et le nom sont obligatoires.';
    if (!EMAIL.test(f.email.trim())) return "Format d'email invalide.";
    if (f.motDePasse.length < 6) return 'Le mot de passe doit contenir au moins 6 caractères.';
    if (f.motDePasse !== f.confirmation) return 'Les mots de passe ne correspondent pas.';
    return '';
  };
 
  const valider = async () => {
    const probleme = verifier();
    setErreur(probleme);
    if (probleme) return;
    setEnvoi(true);
    try {
      await inscrire(f);
    } catch (e) {
      setErreur(e.message);
      setEnvoi(false);
    }
  };
 
  return (
    <ScrollView style={styles.ecran} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <Champ label="Prénom" value={f.prenom} onChangeText={changer('prenom')} />
      <Champ label="Nom" value={f.nom} onChangeText={changer('nom')} />
      <Champ label="Email" value={f.email} onChangeText={changer('email')}
        keyboardType="email-address" autoCapitalize="none" />
      <Champ label="Mot de passe" value={f.motDePasse} onChangeText={changer('motDePasse')} secureTextEntry />
      <Champ label="Confirmation" value={f.confirmation} onChangeText={changer('confirmation')} secureTextEntry />
      {erreur ? <Text style={styles.erreur}>{erreur}</Text> : null}
      <Bouton titre={envoi ? 'Création...' : "S'inscrire"} desactive={envoi} onPress={valider} />
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: COULEURS.fond },
  erreur: { color: COULEURS.danger, marginTop: 8 },
});
