import { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { chargerEvenements } from '../store/evenementsSlice';
import { useFavorisStore, AUCUN_FAVORI } from '../store/useFavorisStore';
import { useAuth } from '../context/AuthContext';
import EvenementCard from '../components/EvenementCard';
import { COULEURS } from '../utils/theme';

export default function MesInscriptionsScreen({ navigation }) {
  const { liste, statut } = useSelector((s) => s.evenements);
  const dispatch = useDispatch();
  const { user } = useAuth();
  const favoris = useFavorisStore((s) => s.favoris[user.id] ?? AUCUN_FAVORI);
  const basculerFavori = useFavorisStore((s) => s.basculerFavori);

  useEffect(() => {
    if (statut === 'idle') dispatch(chargerEvenements());
  }, [statut, dispatch]);

  const mesEvenements = liste
    .filter((e) => e.inscrits.some((p) => p.id === user.id))
    .sort((a, b) => a.dateDebut.localeCompare(b.dateDebut));

  return (
<View style={styles.ecran}>
<FlatList
        data={mesEvenements}
        keyExtractor={(e) => e.id}
        renderItem={({ item }) => (
<EvenementCard evenement={item} favori={favoris.includes(item.id)}
            onOuvrir={(id) => navigation.navigate('DetailEvenement', { id })}
            onFavori={(id) => basculerFavori(user.id, id)} />
        )}
        ListEmptyComponent={<Text style={styles.vide}>Aucune inscription</Text>}
      />
</View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, padding: 12, backgroundColor: COULEURS.fond },
  vide: { textAlign: 'center', color: '#777', marginTop: 30 },
});
