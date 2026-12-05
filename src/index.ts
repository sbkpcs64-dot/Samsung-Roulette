import './localization';
import { initMapSelector } from './mapSelector';
import options from './options';
import { Roulette } from './roulette';

const roulette = new Roulette();

const isLocalhost = ['localhost', '127.0.0.1'].includes(location.hostname);
const mapApiBase = isLocalhost ? 'http://localhost:3000' : 'https://marblerouletteshop.com';

(window as any).roulette = roulette;
(window as any).options = options;

(window as any).initMapSelector = (onMapChange: () => void, toast: (key: string) => void) =>
  initMapSelector({ roulette, apiBase: mapApiBase, onMapChange, toast });
