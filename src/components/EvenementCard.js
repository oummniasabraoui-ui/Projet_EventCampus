import { Text, Pressable } from 'react-native';

export default function EvenementCard({ evenement, onOuvrir }) {
  return (
<Pressable onPress={() => onOuvrir(evenement.id)} style={{ padding: 12 }}>
<Text>{evenement.titre}</Text>
</Pressable>
  );
}
