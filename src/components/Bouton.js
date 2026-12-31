import { Pressable, Text, StyleSheet } from 'react-native';
import { COULEURS } from '../utils/theme';
 
export default function Bouton({ titre, onPress, couleur = COULEURS.bouton, petit = false, desactive = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={desactive}
      style={({ pressed }) => [
        styles.btn,
        petit && styles.petit,
        { backgroundColor: desactive ? COULEURS.gris : couleur, opacity: pressed ? 0.7 : 1 },
      ]}>
      <Text style={[styles.txt, petit && styles.txtPetit]}>{titre}</Text>
    </Pressable>
  );
}
 
const styles = StyleSheet.create({
  btn: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  petit: { paddingVertical: 6, paddingHorizontal: 10, marginTop: 0 },
  txt: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  txtPetit: { fontSize: 13 },
});
