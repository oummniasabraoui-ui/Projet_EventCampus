import { View, Text, TextInput, StyleSheet } from 'react-native';
import { COULEURS } from '../utils/theme';
 
// Un libellé + un TextInput (on évite de répéter le même code dans les formulaires)
export default function Champ({ label, style, ...props }) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={[styles.input, style]} {...props} />
    </View>
  );
}
 
const styles = StyleSheet.create({
  label: { fontWeight: 'bold', color: COULEURS.principal, marginTop: 12, marginBottom: 4 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, fontSize: 15 },
});
