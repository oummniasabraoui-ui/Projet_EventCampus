import { useEffect } from 'react';
import { ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { chargerEvenements } from '../store/evenementsSlice';
import EvenementCard from '../components/EvenementCard';
import Bouton from '../components/Bouton';

export default function AccueilScreen({ navigation }) {
  const liste = useSelector((s) => s.evenements.liste);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(chargerEvenements());
  }, [dispatch]);

  return (
<ScrollView contentContainerStyle={{ padding: 12 }}>
      {liste.map((e) => (
<EvenementCard key={e.id} evenement={e}
          onOuvrir={(id) => navigation.navigate('DetailEvenement', { id })} />
      ))}
<Bouton titre="+ Nouvel événement" onPress={() => navigation.navigate('FormulaireEvenement')} />
</ScrollView>
  );
}
