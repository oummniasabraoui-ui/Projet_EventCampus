import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { COULEURS } from '../utils/theme';
 
export default function Chargement({ message = 'Chargement...' }) {
  return (
    <View style={styles.centre}>
      <ActivityIndicator size="large" color={COULEURS.bouton} />
      <Text style={styles.txt}>{message}</Text>
    </View>
  );
}
 
const styles = StyleSheet.create({
  centre: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 },
  txt: { marginTop: 12, color: '#555', fontSize: 15 },
});
