import { useState } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import Champ from '../components/Champ';
import Bouton from '../components/Bouton';
import { COULEURS } from '../utils/theme';
 
export default function ConnexionScreen({ navigation }) {
  const { connecter } = useAuth();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);
 
  const valider = async () => {
    if (!email.trim() || !motDePasse) {
      setErreur('Remplissez tous les champs.');
      return;
    }
    setErreur('');
    setEnvoi(true);
    try {
      await connecter(email, motDePasse); // la navigation change toute seule
    } catch (e) {
      setErreur(e.message);
      setEnvoi(false);
    }
  };
 
  return (
    <ScrollView style={styles.ecran} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <Text style={styles.titre}>EventCampus</Text>
      <Champ label="Email" value={email} onChangeText={setEmail}
        keyboardType="email-address" autoCapitalize="none" />
      <Champ label="Mot de passe" value={motDePasse} onChangeText={setMotDePasse} secureTextEntry />
      {erreur ? <Text style={styles.erreur}>{erreur}</Text> : null}
      <Bouton titre={envoi ? 'Connexion...' : 'Se connecter'} desactive={envoi} onPress={valider} />
      <Bouton titre="Créer un compte" couleur={COULEURS.secondaire}
        onPress={() => navigation.navigate('Inscription')} />
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: COULEURS.fond },
  titre: { fontSize: 28, fontWeight: 'bold', color: COULEURS.principal, textAlign: 'center', marginVertical: 24 },
  erreur: { color: COULEURS.danger, marginTop: 8 },
});
