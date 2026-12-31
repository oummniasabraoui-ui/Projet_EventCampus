import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Bouton from './Bouton';
import { COULEURS } from '../utils/theme';
 
export default function MessageErreur({ message, onReessayer }) {
  return (
    <View style={styles.centre}>
      <Ionicons name="warning-outline" size={48} color={COULEURS.danger} />
      <Text style={styles.txt}>{message}</Text>
      {onReessayer && <Bouton titre="Réessayer" onPress={onReessayer} />}
    </View>
  );
}
 
const styles = StyleSheet.create({
  centre: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 },
  txt: { color: COULEURS.danger, fontWeight: 'bold', fontSize: 15, textAlign: 'center', marginVertical: 10 },
});
