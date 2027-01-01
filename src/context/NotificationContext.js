import { Alert } from 'react-native';
 
export function NotificationProvider({ children }) {
  return children;
}
 
export function useNotification() {
  return { notifier: (message) => Alert.alert(message) };
}
