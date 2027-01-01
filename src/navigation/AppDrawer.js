import { createDrawerNavigator } from '@react-navigation/drawer';
import MainTabs from './MainTabs';
import StatistiquesScreen from '../screens/StatistiquesScreen';
import { COULEURS } from '../utils/theme';
 
const Drawer = createDrawerNavigator();
 
export default function AppDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{ headerStyle: { backgroundColor: COULEURS.principal }, headerTintColor: '#fff' }}>
      <Drawer.Screen name="Sections" component={MainTabs} options={{ title: 'EventCampus' }} />
      <Drawer.Screen name="Statistiques" component={StatistiquesScreen} />
    </Drawer.Navigator>
  );
}
