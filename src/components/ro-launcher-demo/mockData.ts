import type { BuffPreset, DemoRunner, DemoServer } from './types';

export const DEMO_VERSION = '0.6.0';

/** The on-screen keyboard, row by row. Potions use the first two rows only. */
export const KEY_ROWS = [
  ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9'],
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

export const ALL_KEYS = KEY_ROWS.flat();
export const POT_KEYS = KEY_ROWS.slice(0, 2).flat();

export const DEMO_VITALS = { hp: 1840, maxHp: 2000, sp: 420, maxSp: 600 };

const ANTICHEAT_NOTICE =
  'Se detectó anti-cheat. Confirma con el servidor si Wine, DXVK y la versión de dgVoodoo están permitidos.';

export const DEMO_RUNNERS: DemoRunner[] = [
  {
    id: 'nndsk-ro-proton-0.1.0-dev.3',
    name: 'nndsk-ro-proton 0.1.0-dev.3',
    downloadMb: 381,
  },
  {
    id: 'wine-7.16-staging-tkg-amd64',
    name: 'Wine 7.16 Staging/TkG amd64 · old-WoW64',
    downloadMb: 54,
  },
];

export const DEMO_SERVERS: DemoServer[] = [
  {
    id: 'honeyro',
    name: 'HoneyRO',
    runnerId: 'nndsk-ro-proton-0.1.0-dev.3',
    recommendation: null,
    setup: 'Setup.exe',
    patcher: 'HoneyRO Patcher.exe',
    client: 'x86 · DirectDraw / DirectX 1-7',
    clientNotices: [ANTICHEAT_NOTICE],
  },
  {
    id: 'sakuraro',
    name: 'SakuraRO',
    runnerId: 'wine-7.16-staging-tkg-amd64',
    recommendation: {
      runnerId: 'wine-7.16-staging-tkg-amd64',
      message: 'Gepard 3.0 build 26.9.3.1 recomienda Wine 7.16 old-WoW64 con DXVK 2.6.2.',
      advice: 'Selecciona Wine 7.16 portable old-WoW64; DXVK 2.6.2 conservará Vulkan moderno',
    },
    setup: 'Setup.exe',
    patcher: 'SakuraRO Patcher.exe',
    client: 'x86 · DirectDraw / DirectX 1-7',
    clientNotices: [ANTICHEAT_NOTICE],
  },
  {
    id: 'custom',
    name: 'Mi servidor',
    runnerId: 'nndsk-ro-proton-0.1.0-dev.3',
    recommendation: null,
    setup: 'Setup.exe',
    patcher: null,
    client: 'x86 · Direct3D 9',
    clientNotices: [
      ANTICHEAT_NOTICE,
      'Build de Gepard no validada; conserva un prefix separado al probar runners.',
    ],
  },
];

export const BUFF_PRESETS: { group: string; presets: BuffPreset[] }[] = [
  {
    group: 'Pociones',
    presets: [
      { label: 'Concentration Potion', statusId: 37, key: 'F1' },
      { label: 'Awakening Potion', statusId: 38, key: 'F2' },
      { label: 'Berserk Potion', statusId: 39, key: 'F3' },
    ],
  },
  {
    group: 'Resistencia',
    presets: [
      { label: 'Fireproof Potion', statusId: 910, key: 'F4' },
      { label: 'Waterproof Potion', statusId: 908, key: 'F5' },
      { label: 'Windproof Potion', statusId: 911, key: 'F6' },
      { label: 'Earthproof Potion', statusId: 909, key: 'F7' },
    ],
  },
  {
    group: 'Cajas',
    presets: [
      { label: 'Box of Gloom', statusId: 3, key: 'F8' },
      { label: 'Sunlight Box', statusId: 184, key: 'F9' },
    ],
  },
];

export function getServerById(id: DemoServer['id']): DemoServer {
  const server = DEMO_SERVERS.find(s => s.id === id);
  if (!server) throw new Error(`Unknown demo server: ${id}`);
  return server;
}

export function getRunnerById(id: DemoRunner['id']): DemoRunner {
  const runner = DEMO_RUNNERS.find(r => r.id === id);
  if (!runner) throw new Error(`Unknown demo runner: ${id}`);
  return runner;
}
