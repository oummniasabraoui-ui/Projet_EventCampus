import { ScrollView, View, Text, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { sInscrire, seDesinscrire, supprimerEvenement } from '../store/evenementsSlice';
import { useFavorisStore, AUCUN_FAVORI } from '../store/useFavorisStore';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import useFetch from '../hooks/useFetch';
import { getMeteo, decrireCode } from '../services/meteoService';
import Bouton from '../components/Bouton';
import Chargement from '../components/Chargement';
import MessageErreur from '../components/MessageErreur';
import { VILLES, formatDate } from '../utils/constantes';
import { COULEURS } from '../utils/theme';

function Meteo({ nomVille, jour }) {
  const ville = VILLES.find((v) => v.nom === nomVille) ?? VILLES[0];
  const { donnees, chargement, erreur, recharger } = useFetch(
    (signal) => getMeteo(ville, jour, signal), [nomVille, jour]);

  if (chargement) return <Chargement message="Météo..." />;
  if (erreur) return <MessageErreur message={erreur} onReessayer={recharger} />;
  const d = decrireCode(donnees.code);
  return (
<View style={styles.meteo}>
<Ionicons name={d.icone} size={40} color="#ED7D31" />
<Text>{d.libelle} • {Math.round(donnees.min)}° / {Math.round(donnees.max)}°</Text>
</View>
  );
}

export default function DetailEvenementScreen({ navigation, route }) {
  const { id } = route.params;
  const evenement = useSelector((s) => s.evenements.liste.find((e) => e.id === id));
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { notifier } = useNotification();
  const favoris = useFavorisStore((s) => s.favoris[user.id] ?? AUCUN_FAVORI);
  const basculerFavori = useFavorisStore((s) => s.basculerFavori);

  if (!evenement) return <Text style={styles.vide}>Événement introuvable</Text>;

  const inscrit = evenement.inscrits.some((p) => p.id === user.id);
  const organisateur = evenement.organisateurId === user.id;
  const complet = evenement.inscrits.length >= evenement.capacite;
  const passe = new Date(evenement.dateDebut) < new Date();
  const signaler = (message) => notifier(message, 'erreur');

  const participer = () => {
    const action = inscrit
      ? seDesinscrire({ id, userId: user.id })
      : sInscrire({ id, participant: { id: user.id, nom: `${user.prenom} ${user.nom}` } });
    dispatch(action).unwrap()
      .then(() => notifier(inscrit ? 'Désinscription effectuée' : 'Inscription confirmée', 'succes'))
      .catch(signaler);
  };

  const supprimer = () =>
    Alert.alert('Supprimer', 'Supprimer cet événement ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () =>
          dispatch(supprimerEvenement({ id, userId: user.id })).unwrap()
            .then(() => {
              notifier('Événement supprimé', 'succes');
              navigation.goBack();
            })
            .catch(signaler),
      },
    ]);

  return (
<ScrollView style={styles.ecran} contentContainerStyle={{ padding: 16 }}>
<Text style={styles.titre}>{evenement.titre}</Text>
<Text>{evenement.categorie} • {formatDate(evenement.dateDebut)}</Text>
<Text>{evenement.lieu}, {evenement.ville}</Text>
<Text>Organisateur : {evenement.organisateurNom}</Text>
<Text>Inscrits : {evenement.inscrits.length} / {evenement.capacite}</Text>
<Text style={styles.desc}>{evenement.description}</Text>

<Text style={styles.section}>Météo prévue</Text>
<Meteo nomVille={evenement.ville} jour={evenement.dateDebut.slice(0, 10)} />

<Bouton
        titre={inscrit ? 'Se désinscrire' : complet ? 'Complet' : passe ? 'Événement passé' : "S'inscrire"}
        desactive={passe || (!inscrit && complet)}
        couleur={inscrit ? '#7F7F7F' : COULEURS.succes}
        onPress={participer} />
<Bouton titre={favoris.includes(id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        couleur={COULEURS.secondaire}
        onPress={() => {
          basculerFavori(user.id, id);
          notifier('Favoris mis à jour', 'succes');
        }} />

      {organisateur && (
<View>
<Bouton titre="Modifier" onPress={() => navigation.navigate('FormulaireEvenement', { id })} />
<Bouton titre="Supprimer" couleur={COULEURS.danger} onPress={supprimer} />
<Text style={styles.section}>Participants</Text>
          {evenement.inscrits.length === 0 &&<Text>Aucun inscrit pour le moment</Text>}
          {evenement.inscrits.map((p) =><Text key={p.id}>• {p.nom}</Text>)}
</View>
      )}
</ScrollView>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: COULEURS.fond },
  titre: { fontSize: 22, fontWeight: 'bold', color: COULEURS.principal, marginBottom: 8 },
  desc: { backgroundColor: '#fff', borderRadius: 8, padding: 12, marginTop: 12 },
  section: { fontWeight: 'bold', color: COULEURS.principal, marginTop: 16, marginBottom: 6 },
  meteo: { backgroundColor: '#DBE5F1', borderRadius: 8, padding: 12, alignItems: 'center' },
  vide: { textAlign: 'center', marginTop: 40, color: '#777' },
});
