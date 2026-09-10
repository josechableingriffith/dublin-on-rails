import type { MultiLangString } from '../data/stationsData';

export function getLangText(
  text: MultiLangString | string | null | undefined,
  lang: 'en' | 'es' = 'es'
): string {
  if (!text) return '';
  if (typeof text === 'string') return text;
  return text[lang] || text['en'] || '';
}

export const UI_TRANSLATIONS = {
    en: {
      welcome: "Welcome!",
      subWelcome: "Head to a station to get started",
      closest: "Your closest station",
      onWayTo: "On your way to",
      arriveTo: "You have arrived to",
      explore: "Explore",
      mostVisited: "Most Visited",
      stopIn: "Don't forget stop in...",
      exploreRoute: "Explore the route",
      north: "Northbound",
      south: "Southbound",
      here: "You are here",
      btnExploring: "Keep exploring",
      btnBack: "Back to route",
      aboutPlace: "About this place",
      doYouKnow: "Did you know?",
      distance: "Distance",
      walking: "Walking",
      tickets: "Get tickets",
      playAudio: "Play audio guide",
    },
    es: {
      welcome: "¡Bienvenido!",
      subWelcome: "Ve a una estación para iniciar",
      closest: "Tu estación más cercana",
      onWayTo: "En camino a",
      arriveTo: "Has llegado a",
      explore: "Explora",
      mostVisited: "Más visitado",
      stopIn: "No olvides pasar por...",
      exploreRoute: "Explora la ruta",
      north: "Hacia el norte",
      south: "Hacia el sur",
      here: "Estas aquí",
      btnExploring: "Seguir Explorando",
      btnBack: "Regresar a ruta",
      aboutPlace: "Acerca de este lugar",
      doYouKnow: "¿Sabías que...?",
      distance: "Distancia",
      walking: "Caminando",
      tickets: "Comprar entradas",
      playAudio: "Reproducir audioguía",
    }
};