import { sauver, lire } from './stockage';

const CLE = 'evenements';

export const getEvenements = () => lire(CLE, []);

export async function creerEvenement(donnees) {
  const liste = await getEvenements();
  const evenement = { ...donnees, id: Date.now().toString(), inscrits: [] };
  await sauver(CLE, [...liste, evenement]);
  return evenement;
}

// Applique une modification à un seul événement puis enregistre la liste
async function changer(id, fn) {
  const liste = await getEvenements();
  const ancien = liste.find((e) => e.id === id);
  if (!ancien) throw new Error('Événement introuvable.');
  const nouveau = fn(ancien);
  await sauver(CLE, liste.map((e) => (e.id === id ? nouveau : e)));
  return nouveau;
}

export const modifierEvenement = (id, donnees, userId) =>
  changer(id, (e) => {
    if (e.organisateurId !== userId) throw new Error("Seul l'organisateur peut modifier.");
    if (donnees.capacite < e.inscrits.length)
      throw new Error(`Capacité trop petite : ${e.inscrits.length} inscrit(s).`);
    return { ...e, ...donnees };
  });

export async function supprimerEvenement(id, userId) {
  const liste = await getEvenements();
  const e = liste.find((x) => x.id === id);
  if (e && e.organisateurId !== userId) throw new Error("Seul l'organisateur peut supprimer.");
  await sauver(CLE, liste.filter((x) => x.id !== id));
}

export const inscrireParticipant = (id, participant) =>
  changer(id, (e) => {
    if (e.inscrits.some((p) => p.id === participant.id)) throw new Error('Vous êtes déjà inscrit.');
    if (e.inscrits.length >= e.capacite) throw new Error('Événement complet.');
    return { ...e, inscrits: [...e.inscrits, participant] };
  });

export const desinscrireParticipant = (id, userId) =>
  changer(id, (e) => ({ ...e, inscrits: e.inscrits.filter((p) => p.id !== userId) }));