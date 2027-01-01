export function validerEvenement(f) {
  if (f.titre.trim().length < 3) return 'Le titre doit contenir au moins 3 caractères.';
  if (!f.description.trim()) return 'La description est obligatoire.';
  if (!f.lieu.trim()) return 'Le lieu est obligatoire.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date)) return 'Date au format AAAA-MM-JJ.';
  if (!/^\d{2}:\d{2}$/.test(f.heure)) return 'Heure au format HH:MM.';
  const d = new Date(`${f.date}T${f.heure}:00`);
  
  if (Number.isNaN(d.getTime()) || d.getDate() !== Number(f.date.slice(8))) return "Cette date n'existe pas.";
  if (d <= new Date()) return 'La date doit être dans le futur.';
  if (!/^\d+$/.test(f.capacite) || Number(f.capacite) < 1) return 'La capacité doit être un nombre positif.';
  return '';
}
