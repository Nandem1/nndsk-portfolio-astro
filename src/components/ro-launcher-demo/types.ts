export type RunnerId = 'nndsk-ro-proton-0.1.0-dev.3' | 'wine-7.16-staging-tkg-amd64';

export type ServerId = 'honeyro' | 'sakuraro' | 'custom';

export interface DemoRunner {
  id: RunnerId;
  name: string;
  downloadMb: number;
}

export interface EnvironmentNotice {
  title: string;
  message: string;
  advice: string;
}

export interface DemoServer {
  id: ServerId;
  name: string;
  runnerId: RunnerId;
  /** Runner the launcher recommends for this Gepard build, or null when it has no record of it. */
  recommendation: { runnerId: RunnerId; message: string; advice: string } | null;
  setup: string;
  patcher: string | null;
  client: string;
  clientNotices: string[];
}

export type Standing = 'unprepared' | 'ready' | 'playing';

export type ToolView = 'combat' | 'buffs';

export type ToolId = 'autopot' | 'spammer' | 'autobuff';

export type DemoPage = 'main' | 'server';

export type DemoMenuId = 'server' | 'dgvoodoo';

export type DisclosureId = 'environment' | 'client' | 'autopot' | 'spammer' | 'presets' | 'logs';

export interface PrepareStep {
  step: string;
  percent: number;
  durationMs: number;
}

export interface Preparation {
  serverId: ServerId;
  runnerId: RunnerId;
  /** False when another server already downloaded this runner. */
  download: boolean;
  stepIndex: number;
}

export interface BuffPreset {
  statusId: number;
  label: string;
  key: string;
}

export interface AutobuffRule extends BuffPreset {
  enabled: boolean;
}

export interface DemoState {
  selectedServerId: ServerId;
  page: DemoPage;
  draftRunnerId: RunnerId;
  runnerByServer: Partial<Record<ServerId, RunnerId>>;
  /** Environments already built. Each server has one per runner. */
  readyPrefixes: string[];
  preparation: Preparation | null;
  playingServerId: ServerId | null;
  dgvoodooServers: ServerId[];
  openMenu: DemoMenuId | null;
  open: DisclosureId[];
  logs: string[];
  toolView: ToolView;
  activeTools: ToolId[];
  autopot: {
    proactive: boolean;
    hpKey: string;
    spKey: string;
    hpPercent: number;
    spPercent: number;
    delayMs: number;
  };
  spammer: {
    keys: string[];
    delayMs: number;
    shift: boolean;
    gear: boolean;
  };
  autobuffRules: AutobuffRule[];
}

export type DemoAction =
  | { type: 'selectServer'; serverId: ServerId }
  | { type: 'editServer' }
  | { type: 'setDraftRunner'; runnerId: RunnerId }
  | { type: 'closeServerForm'; save: boolean }
  | { type: 'prepare'; instant: boolean }
  | { type: 'rebuild'; instant: boolean }
  | { type: 'prepareTick' }
  | { type: 'play' }
  | { type: 'stop' }
  | { type: 'openProgram'; name: string }
  | { type: 'toggleDgvoodoo' }
  | { type: 'setMenu'; menu: DemoMenuId | null }
  | { type: 'toggleDisclosure'; id: DisclosureId }
  | { type: 'clearLogs' }
  | { type: 'setToolView'; view: ToolView }
  | { type: 'toggleTool'; tool: ToolId }
  | { type: 'setAutopot'; patch: Partial<DemoState['autopot']> }
  | { type: 'setSpammer'; patch: Partial<Omit<DemoState['spammer'], 'keys'>> }
  | { type: 'toggleSpammerKey'; key: string }
  | { type: 'addBuff'; preset: BuffPreset }
  | { type: 'removeBuff'; statusId: number }
  | { type: 'setBuff'; statusId: number; patch: Partial<Pick<AutobuffRule, 'enabled' | 'key'>> };
