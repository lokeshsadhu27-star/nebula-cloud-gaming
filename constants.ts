import { Game } from './types';

export const GAMES: Game[] = [
  {
    id: 'gta-clone',
    title: 'Metro Drift: Vice City',
    genre: 'Open World / Racing',
    image: 'https://picsum.photos/seed/car1/800/450',
    description: 'High-speed urban driving simulator with intense traffic dodging mechanics.',
    type: 'RACING',
    minBandwidth: 15,
    tier: 'PRO'
  },
  {
    id: 'minecraft-clone',
    title: 'Block World',
    genre: 'Sandbox',
    image: 'https://picsum.photos/seed/blocks/800/450',
    description: 'Build and survive in a procedurally generated voxel environment.',
    type: 'COLLECTOR',
    minBandwidth: 5,
    tier: 'BASIC'
  },
  {
    id: 'valorant-clone',
    title: 'Tactical Strike',
    genre: 'FPS',
    image: 'https://picsum.photos/seed/shooter1/800/450',
    description: 'Precision aim trainer and tactical shooter simulation.',
    type: 'SHOOTER',
    minBandwidth: 25,
    tier: 'ULTRA'
  },
  {
    id: 'cyberpunk-clone',
    title: 'Neon Night City',
    genre: 'RPG',
    image: 'https://picsum.photos/seed/cyber/800/450',
    description: 'Explore a futuristic dystopian city. Heavy graphical requirements.',
    type: 'COLLECTOR',
    minBandwidth: 40,
    tier: 'ULTRA'
  },
  {
    id: 'fortnite-clone',
    title: 'Battle Island',
    genre: 'Battle Royale',
    image: 'https://picsum.photos/seed/fortnite/800/450',
    description: 'Survival of the fittest. Collect resources and avoid the storm.',
    type: 'SHOOTER',
    minBandwidth: 20,
    tier: 'PRO'
  },
  {
    id: 'nfs-clone',
    title: 'Speed Limitless',
    genre: 'Racing',
    image: 'https://picsum.photos/seed/speed/800/450',
    description: 'Pure adrenaline racing on highway tracks.',
    type: 'RACING',
    minBandwidth: 15,
    tier: 'PRO'
  }
];

export const MOCK_HISTORY_LENGTH = 20;
