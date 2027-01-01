import { useCallback, useEffect, useState } from 'react';

export default function useFetch(requete, deps = []) {
  const [donnees, setDonnees] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [version, setVersion] = useState(0); // +1 à chaque appel de recharger()

  useEffect(() => {
    const controleur = new AbortController();
    setChargement(true);
    setErreur(null);
    requete(controleur.signal)
      .then((res) => setDonnees(res))
      .catch((e) => { if (!controleur.signal.aborted) setErreur(e.message); })
      .finally(() => { if (!controleur.signal.aborted) setChargement(false); });
    return () => controleur.abort(); // annule la requête en cours
  }, [...deps, version]); // eslint-disable-line react-hooks/exhaustive-deps

  const recharger = useCallback(() => setVersion((v) => v + 1), []);
  return { donnees, chargement, erreur, recharger };
}
