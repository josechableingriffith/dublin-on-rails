import { atom } from 'nanostores';
import { persistentAtom } from '@nanostores/persistent';


export const $varUserCoords = atom(null); 
export const $varClosestStation = atom(null); 
export const $varClosestStationDist = atom(null); 

export const $varDirection = atom(null);
export const $varActualStation = atom(null);
export const $varPreviousStation = atom(null);
export const $varNextStation = atom(null);

export const $varAccessAllowed = atom(false);

export const $currentLang = persistentAtom('app_lang', 'en');