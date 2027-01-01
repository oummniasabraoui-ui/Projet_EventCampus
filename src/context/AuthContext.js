import { createContext, useContext, useEffect, useState } from 'react';
import * as service from '../services/userService';
 
const AuthContext = createContext(null);
 
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [chargement, setChargement] = useState(true);
 
  useEffect(() => {
    service.lireSession()
      .then(setUser)
      .finally(() => setChargement(false));
  }, []);
 
  const inscrire = async (donnees) => setUser(await service.inscrire(donnees));
  const connecter = async (email, mdp) => setUser(await service.connecter(email, mdp));
  const deconnecter = async () => {
    await service.deconnecter();
    setUser(null);
  };
 
  return (
    <AuthContext.Provider value={{ user, chargement, inscrire, connecter, deconnecter }}>
      {children}
    </AuthContext.Provider>
  );
}
 
export function useAuth() {
  const contexte = useContext(AuthContext);
  if (!contexte) throw new Error('useAuth doit être utilisé dans AuthProvider');
  return contexte;
}
