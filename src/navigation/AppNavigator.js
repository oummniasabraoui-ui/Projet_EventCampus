import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import Chargement from '../components/Chargement';
import AppDrawer from './AppDrawer';
import ConnexionScreen from '../screens/ConnexionScreen';
import InscriptionScreen from '../screens/InscriptionScreen';
import DetailEvenementScreen from '../screens/DetailEvenementScreen';
import FormulaireEvenementScreen from '../screens/FormulaireEvenementScreen';
import { COULEURS } from '../utils/theme';
 
const Stack = createNativeStackNavigator();
 
export default function AppNavigator() {
  const { user, chargement } = useAuth();
 
  if (chargement) return <Chargement message="Ouverture d'EventCampus..." />; // écran de démarrage
 
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerStyle: { backgroundColor: COULEURS.principal }, headerTintColor: '#fff' }}>
        {!user ? (
          <>
            <Stack.Screen name="Connexion" component={ConnexionScreen} />
            <Stack.Screen name="Inscription" component={InscriptionScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Application" component={AppDrawer} options={{ headerShown: false }} />
            <Stack.Screen name="DetailEvenement" component={DetailEvenementScreen} options={{ title: 'Détail' }} />
            <Stack.Screen
              name="FormulaireEvenement"
              component={FormulaireEvenementScreen}
              options={({ route }) => ({ title: route.params?.id ? 'Modifier' : 'Nouvel événement' })}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
