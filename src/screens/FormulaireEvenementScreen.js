import { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { ajouterEvenement, modifierEvenement } from '../store/evenementsSlice';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import Champ from '../components/Champ';
import Bouton from '../components/Bouton';
import { validerEvenement } from '../utils/validation';
import { CATEGORIES, VILLES } from '../utils/constantes';
import { COULEURS } from '../utils/theme';

// Une rangée de boutons pour choisir une valeur
function Choix({ label, options, valeur, onChoisir }) {
  return (
<View>
<Text style={styles.label}>{label}</Text>
<View style={styles.ligne}>
        {options.map((o) => (
<Bouton key={o} titre={o} petit
            couleur={valeur === o ? COULEURS.principal : COULEURS.gris}
            onPress={() => onChoisir(o)} />
        ))}
</View>
</View>
  );
}

export default function FormulaireEvenementScreen({ navigation, route }) {
  const id = route.params?.id; // undefined en mode création
  const existant = useSelector((s) => s.evenements.liste.find((e) => e.id === id));
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { notifier } = useNotification();
  const [f, setF] = useState({
    titre: existant?.titre ?? '',
    description: existant?.description ?? '',
    categorie: existant?.categorie ?? CATEGORIES[0],
    ville: existant?.ville ?? VILLES[0].nom,
    lieu: existant?.lieu ?? '',
    date: existant?.dateDebut.slice(0, 10) ?? '',
    heure: existant?.dateDebut.slice(11, 16) ?? '',
    capacite: existant ? String(existant.capacite) : '',
  });
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);
  const changer = (cle) => (valeur) => setF((ancien) => ({ ...ancien, [cle]: valeur }));

  const enregistrer = async () => {
    const probleme = validerEvenement(f);
    setErreur(probleme);
    if (probleme) return;
    const donnees = {
      titre: f.titre.trim(),
      description: f.description.trim(),
      categorie: f.categorie,
      ville: f.ville,
      lieu: f.lieu.trim(),
      dateDebut: `${f.date}T${f.heure}:00`,
      capacite: Number(f.capacite),
    };
    setEnvoi(true);
    try {
      if (existant) await dispatch(modifierEvenement({ id, donnees, userId: user.id })).unwrap();
      else await dispatch(ajouterEvenement({
        ...donnees, organisateurId: user.id, organisateurNom: `${user.prenom} ${user.nom}`,
      })).unwrap();
      notifier(existant ? 'Événement modifié' : 'Événement créé', 'succes');
      navigation.goBack();
    } catch (message) {
      setErreur(message);
      setEnvoi(false);
    }
  };

  return (
<ScrollView style={styles.ecran} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
<Champ label="Titre *" value={f.titre} onChangeText={changer('titre')} />
<Champ label="Description *" value={f.description} onChangeText={changer('description')}
        multiline style={styles.zone} />
<Choix label="Catégorie" options={CATEGORIES} valeur={f.categorie} onChoisir={changer('categorie')} />
<Choix label="Ville" options={VILLES.map((v) => v.nom)} valeur={f.ville} onChoisir={changer('ville')} />
<Champ label="Lieu *" value={f.lieu} onChangeText={changer('lieu')} placeholder="Ex. : Amphi A" />
<Champ label="Date *" value={f.date} onChangeText={changer('date')} placeholder="2027-01-25" />
<Champ label="Heure *" value={f.heure} onChangeText={changer('heure')} placeholder="14:00" />
<Champ label="Capacité *" value={f.capacite} onChangeText={changer('capacite')} keyboardType="number-pad" />
      {erreur ? <Text style={styles.erreur}>{erreur}</Text> : null}
<Bouton titre={envoi ? 'Enregistrement...' : existant ? 'Enregistrer' : "Créer l'événement"}
        desactive={envoi} onPress={enregistrer} />
</ScrollView>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: COULEURS.fond },
  label: { fontWeight: 'bold', color: COULEURS.principal, marginTop: 12, marginBottom: 4 },
  ligne: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  zone: { height: 80, textAlignVertical: 'top' },
  erreur: { color: COULEURS.danger, marginTop: 8 },
});