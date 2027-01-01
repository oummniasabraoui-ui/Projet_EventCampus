import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { AuthProvider } from './src/context/AuthContext';
import { NotificationProvider } from './src/context/NotificationContext';
import AppNavigator from './src/navigation/AppNavigator';
 
export default function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <NotificationProvider>
          <AppNavigator />
        </NotificationProvider>
      </AuthProvider>
    </Provider>
  );
}
