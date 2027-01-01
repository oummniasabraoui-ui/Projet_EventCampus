import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import Bouton from '../components/Bouton';
import { COULEURS } from '../utils/theme';
 
function Info({ label, valeur }) {
  return (
    <View style={styles.info}>
      <Text style={styles.label}>{label}</Text>
      <Text>{valeur}</Text>
    </View>
  );
}
 
export default function ProfilScreen({ navigation }) {
  const { user, deconnecter } = useAuth();
  return (
    <ScrollView style={styles.ecran} contentContainerStyle={{ padding: 16 }}>
      <Info label="Prénom" valeur={user.prenom} />
      <Info label="Nom" valeur={user.nom} />
      <Info label="Email" valeur={user.email} />
      <Bouton titre="Mes statistiques" couleur={COULEURS.secondaire}
        onPress={() => navigation.navigate('Statistiques')} />
      <Bouton titre="Se déconnecter" couleur={COULEURS.danger} onPress={deconnecter} />
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: COULEURS.fond },
  info: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#fff',
    borderRadius: 8, padding: 12, marginBottom: 6 },
  label: { fontWeight: 'bold', color: COULEURS.principal },
});
