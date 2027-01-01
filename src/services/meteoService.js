
export async function getMeteo(ville, jour, signal) {

  // Construire l'URL de l'API
  const url = 'https://api.open-meteo.com/v1/forecast'
    + `?latitude=${ville.lat}&longitude=${ville.lon}`
    + '&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto'
    + `&start_date=${jour}&end_date=${jour}`;

  let res;

  // Envoyer la requête à l'API
  try {
    res = await fetch(url, { signal });

  } catch (e) {
    if (e.name === 'AbortError') throw e;

    throw new Error(
      'Pas de connexion Internet ou serveur injoignable.'
    );
  }

  // Vérifier la réponse
  if (res.status === 400) {
    throw new Error(
      'Météo pas encore disponible pour cette date.'
    );
  }

  if (!res.ok) {
    throw new Error(
      `Erreur du serveur météo (${res.status}).`
    );
  }

  // Récupérer les données JSON
  const data = await res.json();

  // Vérifier les données disponibles
  if (!data.daily || !data.daily.time?.length) {
    throw new Error('Aucune donnée météo disponible.');
  }

  // Retourner les informations météo
  return {
    code: data.daily.weather_code[0],
    min: data.daily.temperature_2m_min[0],
    max: data.daily.temperature_2m_max[0]
  };
}


// Transformer le code météo en description
export function decrireCode(code) {

  if (code === 0) {
    return {
      libelle: 'Ciel dégagé',
      icone: 'sunny-outline'
    };
  }

  if (code <= 3) {
    return {
      libelle: 'Partiellement nuageux',
      icone: 'partly-sunny-outline'
    };
  }

  if (code <= 48) {
    return {
      libelle: 'Brouillard',
      icone: 'cloud-outline'
    };
  }

  if (code <= 67) {
    return {
      libelle: 'Pluie',
      icone: 'rainy-outline'
    };
  }

  if (code <= 77) {
    return {
      libelle: 'Neige',
      icone: 'snow-outline'
    };
  }

  if (code <= 82) {
    return {
      libelle: 'Averses',
      icone: 'rainy-outline'
    };
  }

  return {
    libelle: 'Orage',
    icone: 'thunderstorm-outline'
  };
}
