import { getRunnerById, getServerById } from './mockData';
import type {
  DemoAction,
  DemoServer,
  DemoState,
  EnvironmentNotice,
  Preparation,
  PrepareStep,
  RunnerId,
  ServerId,
  Standing,
  ToolId,
} from './types';

export const LOG_PREPARE = '[demo] Simulación. No descarga el runner ni crea un WINEPREFIX.';
export const LOG_PLAY =
  '[demo] El sitio no abre el juego. RO-Launcher es una app de escritorio para Linux.';
export const LOG_TOOL: Record<ToolId, string> = {
  autopot: '[demo] AutoPot simulado. No lee memoria ni envía teclas.',
  spammer: '[demo] Spammer simulado. No envía teclas ni clics.',
  autobuff: '[demo] AutoBuff simulado. No lee estados ni envía teclas.',
};

const MAX_LOG_LINES = 200;

export const initialDemoState: DemoState = {
  selectedServerId: 'honeyro',
  page: 'main',
  draftRunnerId: 'nndsk-ro-proton-0.1.0-dev.3',
  runnerByServer: {},
  readyPrefixes: [],
  preparation: null,
  playingServerId: null,
  dgvoodooServers: [],
  openMenu: null,
  open: [],
  logs: [],
  toolView: 'combat',
  activeTools: [],
  autopot: {
    proactive: false,
    hpKey: 'F8',
    spKey: 'F9',
    hpPercent: 80,
    spPercent: 50,
    delayMs: 100,
  },
  spammer: { keys: ['F1'], delayMs: 16, shift: false, gear: false },
  autobuffRules: [
    { label: 'Concentration Potion', statusId: 37, key: 'F1', enabled: true },
    { label: 'Awakening Potion', statusId: 38, key: 'F2', enabled: true },
  ],
};

/** The steps the launcher reports while it builds an environment. */
export function prepareSteps({ runnerId, download }: Preparation): PrepareStep[] {
  const { downloadMb } = getRunnerById(runnerId);
  const downloading = (ratio: number) =>
    `Descargando ${runnerId} · ${Math.round(downloadMb * ratio)} / ${downloadMb} MB`;
  return [
    ...(download
      ? [
          { step: downloading(0.3), percent: 12, durationMs: 520 },
          { step: downloading(0.8), percent: 30, durationMs: 620 },
          { step: `Verificando e instalando ${runnerId}...`, percent: 38, durationMs: 520 },
        ]
      : []),
    { step: 'Creando entorno aislado...', percent: 40, durationMs: 300 },
    { step: 'Inicializando entorno...', percent: 45, durationMs: 620 },
    { step: 'Preparando Wine Gecko...', percent: 50, durationMs: 480 },
    { step: 'Preparando gráficos...', percent: 55, durationMs: 300 },
    { step: 'Instalando vcredist_2019...', percent: 65, durationMs: 640 },
    { step: 'Instalando d3dx9...', percent: 75, durationMs: 380 },
    { step: 'Instalando corefonts...', percent: 88, durationMs: 620 },
    { step: 'Configurando audio...', percent: 96, durationMs: 240 },
    { step: '¡Listo!', percent: 100, durationMs: 260 },
  ];
}

export function runnerIdOf(state: DemoState, server: DemoServer): RunnerId {
  return state.runnerByServer[server.id] ?? server.runnerId;
}

function prefixKey(serverId: ServerId, runnerId: RunnerId): string {
  return `${serverId}::${runnerId}`;
}

export function standingOf(state: DemoState, server: DemoServer): Standing {
  if (state.playingServerId === server.id) return 'playing';
  return state.readyPrefixes.includes(prefixKey(server.id, runnerIdOf(state, server)))
    ? 'ready'
    : 'unprepared';
}

export function isPreparing(state: DemoState, server: DemoServer): boolean {
  return state.preparation?.serverId === server.id;
}

/** What the environment check would warn about with the chosen runner. */
export function environmentNotices(state: DemoState, server: DemoServer): EnvironmentNotice[] {
  const { recommendation } = server;
  if (!recommendation || recommendation.runnerId === runnerIdOf(state, server)) return [];
  return [
    {
      title: 'Compatibilidad de Gepard',
      message: recommendation.message,
      advice: recommendation.advice,
    },
  ];
}

/** Why the tools cannot be turned on right now, or null if they can. */
export function toolsUnavailable(state: DemoState): string | null {
  if (state.playingServerId === null) return 'Se activa al abrir el juego';
  if (state.playingServerId !== state.selectedServerId) return 'Hay otro servidor en juego';
  return null;
}

export function isToolActive(state: DemoState, tool: ToolId): boolean {
  return toolsUnavailable(state) === null && state.activeTools.includes(tool);
}

export function hasWhatItNeeds(state: DemoState, tool: ToolId): boolean {
  if (tool === 'spammer') return state.spammer.keys.length > 0;
  if (tool === 'autobuff') return state.autobuffRules.some(rule => rule.enabled);
  return true;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function toggled<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter(entry => entry !== item) : [...list, item];
}

function withLog(state: DemoState, ...lines: string[]): DemoState {
  return { ...state, logs: [...state.logs, ...lines].slice(-MAX_LOG_LINES) };
}

/** Turns off whatever was left without a key or a buff to work with. */
function withUsableTools(state: DemoState): DemoState {
  return { ...state, activeTools: state.activeTools.filter(tool => hasWhatItNeeds(state, tool)) };
}

function startPreparation(state: DemoState, instant: boolean, rebuild: boolean): DemoState {
  const server = getServerById(state.selectedServerId);
  const standing = standingOf(state, server);
  if (state.preparation || standing !== (rebuild ? 'ready' : 'unprepared')) return state;

  const runnerId = runnerIdOf(state, server);
  const key = prefixKey(server.id, runnerId);
  const preparation: Preparation = {
    serverId: server.id,
    runnerId,
    download: !state.readyPrefixes.some(ready => ready.endsWith(`::${runnerId}`)),
    stepIndex: 0,
  };
  const intro = withLog(
    { ...state, openMenu: null },
    LOG_PREPARE,
    ...(rebuild ? [`[demo] Rearmando el entorno de ${server.name}...`] : [])
  );
  if (instant) {
    return withLog(
      { ...intro, readyPrefixes: [...state.readyPrefixes.filter(ready => ready !== key), key] },
      `[demo] Entorno de ${server.name} listo`
    );
  }
  return withLog(
    {
      ...intro,
      readyPrefixes: state.readyPrefixes.filter(ready => ready !== key),
      preparation,
    },
    `[demo] ${prepareSteps(preparation)[0].step}`
  );
}

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'selectServer':
      return {
        ...state,
        selectedServerId: action.serverId,
        page: 'main',
        openMenu: null,
        open: state.open.filter(id => id !== 'environment' && id !== 'client'),
      };
    case 'editServer':
      return {
        ...state,
        page: 'server',
        openMenu: null,
        draftRunnerId: runnerIdOf(state, getServerById(state.selectedServerId)),
      };
    case 'setDraftRunner':
      return { ...state, draftRunnerId: action.runnerId };
    case 'closeServerForm':
      return {
        ...state,
        page: 'main',
        runnerByServer: action.save
          ? { ...state.runnerByServer, [state.selectedServerId]: state.draftRunnerId }
          : state.runnerByServer,
      };
    case 'prepare':
      return startPreparation(state, action.instant, false);
    case 'rebuild':
      return startPreparation(state, action.instant, true);
    case 'prepareTick': {
      const { preparation } = state;
      if (!preparation) return state;
      const steps = prepareSteps(preparation);
      const stepIndex = preparation.stepIndex + 1;
      if (stepIndex < steps.length) {
        return withLog(
          { ...state, preparation: { ...preparation, stepIndex } },
          `[demo] ${steps[stepIndex].step}`
        );
      }
      return withLog(
        {
          ...state,
          preparation: null,
          readyPrefixes: [
            ...state.readyPrefixes,
            prefixKey(preparation.serverId, preparation.runnerId),
          ],
        },
        `[demo] Entorno de ${getServerById(preparation.serverId).name} listo`
      );
    }
    case 'play': {
      const server = getServerById(state.selectedServerId);
      if (state.playingServerId || standingOf(state, server) !== 'ready') return state;
      return withLog({ ...state, playingServerId: server.id, activeTools: [] }, LOG_PLAY);
    }
    case 'stop': {
      if (!state.playingServerId) return state;
      const { name } = getServerById(state.playingServerId);
      return withLog(
        { ...state, playingServerId: null, activeTools: [] },
        `[demo] ${name} cerrado`
      );
    }
    case 'openProgram':
      return withLog(state, `[demo] El sitio no abre ${action.name}.`);
    case 'toggleDgvoodoo': {
      const installed = state.dgvoodooServers.includes(state.selectedServerId);
      return withLog(
        {
          ...state,
          openMenu: null,
          dgvoodooServers: toggled(state.dgvoodooServers, state.selectedServerId),
        },
        `[demo] dgVoodoo ${installed ? 'quitado' : 'instalado'}. No cambia archivos reales.`
      );
    }
    case 'setMenu':
      return { ...state, openMenu: action.menu };
    case 'toggleDisclosure':
      return { ...state, open: toggled(state.open, action.id) };
    case 'clearLogs':
      return { ...state, logs: [] };
    case 'setToolView':
      return { ...state, toolView: action.view };
    case 'toggleTool': {
      const { tool } = action;
      if (toolsUnavailable(state) || !hasWhatItNeeds(state, tool)) return state;
      const next = { ...state, activeTools: toggled(state.activeTools, tool) };
      return next.activeTools.includes(tool) ? withLog(next, LOG_TOOL[tool]) : next;
    }
    case 'setAutopot': {
      const autopot = { ...state.autopot, ...action.patch };
      return {
        ...state,
        autopot: {
          ...autopot,
          hpPercent: clamp(Math.round(autopot.hpPercent) || 1, 1, 99),
          spPercent: clamp(Math.round(autopot.spPercent) || 1, 1, 99),
          delayMs: clamp(autopot.delayMs, 10, 200),
        },
      };
    }
    case 'setSpammer': {
      const spammer = { ...state.spammer, ...action.patch };
      return { ...state, spammer: { ...spammer, delayMs: clamp(spammer.delayMs, 16, 50) } };
    }
    case 'toggleSpammerKey': {
      const keys = toggled(state.spammer.keys, action.key);
      return withUsableTools({
        ...state,
        spammer: { ...state.spammer, keys, shift: state.spammer.shift && keys.length > 0 },
      });
    }
    case 'addBuff':
      if (state.autobuffRules.some(rule => rule.statusId === action.preset.statusId)) return state;
      return {
        ...state,
        autobuffRules: [...state.autobuffRules, { ...action.preset, enabled: true }],
      };
    case 'removeBuff':
      return withUsableTools({
        ...state,
        autobuffRules: state.autobuffRules.filter(rule => rule.statusId !== action.statusId),
      });
    case 'setBuff':
      return withUsableTools({
        ...state,
        autobuffRules: state.autobuffRules.map(rule =>
          rule.statusId === action.statusId ? { ...rule, ...action.patch } : rule
        ),
      });
    default:
      return state;
  }
}
