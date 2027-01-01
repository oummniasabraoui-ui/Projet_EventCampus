import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import AccueilScreen from '../screens/AccueilScreen';
import FavorisScreen from '../screens/FavorisScreen';
import MesInscriptionsScreen from '../screens/MesInscriptionsScreen';
import ProfilScreen from '../screens/ProfilScreen';
import { COULEURS } from '../utils/theme';
 
const Tab = createBottomTabNavigator();
const ICONES = {
  Accueil: 'home-outline',
  Favoris: 'heart-outline',
  MesInscriptions: 'calendar-outline',
  Profil: 'person-outline',
};
 
export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COULEURS.principal,
        tabBarIcon: ({ color, size }) => <Ionicons name={ICONES[route.name]} size={size} color={color} />,
      })}>
      <Tab.Screen name="Accueil" component={AccueilScreen} />
      <Tab.Screen name="Favoris" component={FavorisScreen} />
      <Tab.Screen name="MesInscriptions" component={MesInscriptionsScreen} options={{ title: 'Inscriptions' }} />
      <Tab.Screen name="Profil" component={ProfilScreen} />
    </Tab.Navigator>
  );
}
