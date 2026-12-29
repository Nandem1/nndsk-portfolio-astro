import type { CSSProperties } from 'react';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-[rgb(var(--ro-c-accent))]';

export const demoChrome =
  'ro-demo @container overflow-hidden rounded-[14px] border border-[rgb(var(--ro-c-line-soft))] bg-[rgb(var(--ro-c-surface))] text-[13px] leading-5';

export const card =
  'flex min-w-0 flex-col gap-3 rounded-[14px] border border-[rgb(var(--ro-c-line-soft))] bg-[rgb(var(--ro-c-panel))] px-[18px] py-4';

export const heading = 'truncate text-xl font-semibold leading-7';

export const caption = 'text-[11px] leading-4 text-[rgb(var(--ro-c-muted))]';

export const textMuted = 'text-[rgb(var(--ro-c-muted))]';
export const textOk = 'text-[rgb(var(--ro-c-ok))]';

const button = `inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[9px] font-medium select-none transition-colors duration-120 disabled:pointer-events-none ${focusRing}`;

const buttonFace =
  'border border-[rgb(var(--ro-c-line))] bg-[rgb(var(--ro-c-panel-raised))] text-[rgb(var(--ro-c-ink))] hover:bg-[rgb(var(--ro-c-line))] disabled:text-[rgb(var(--ro-c-outline))]';

export const btnAction = `${button} ${buttonFace} h-8 px-3 text-xs`;

export const btnGhost = `${button} h-8 px-2 text-xs text-[rgb(var(--ro-c-ink))] hover:bg-[rgb(var(--ro-c-panel-raised))] disabled:text-[rgb(var(--ro-c-outline))]`;

export const btnPrimary = `${button} h-10 min-w-40 bg-[rgb(var(--ro-c-accent))] px-6 text-sm font-semibold text-[rgb(var(--ro-c-on-accent))] hover:bg-[rgb(var(--ro-c-accent-hover))] disabled:opacity-50`;

export const btnSave = `${button} h-8 bg-[rgb(var(--ro-c-accent))] px-3 text-[rgb(var(--ro-c-on-accent))] hover:bg-[rgb(var(--ro-c-accent-hover))]`;

export const btnLarge = `${button} ${buttonFace} h-10 min-w-40 px-4 text-sm`;

export const btnDisclosure = btnGhost;

export const serverRow = `flex w-full items-center gap-2.5 rounded-[9px] px-2.5 py-2 text-left transition-colors duration-120 hover:bg-[rgb(var(--ro-c-panel-raised))] ${focusRing}`;

export const rowSelected = 'bg-[rgb(var(--ro-c-panel-raised))]';

export const fieldFace =
  'h-8 rounded-[9px] border border-[rgb(var(--ro-c-line))] bg-[rgb(var(--ro-c-field))] text-[13px] text-[rgb(var(--ro-c-ink))] transition-colors duration-120 hover:border-[rgb(var(--ro-c-line-strong))]';

export const selectFace = `${fieldFace} pl-3 pr-8`;

export const tabList =
  'flex w-60 max-w-full gap-1 rounded-[11px] bg-[rgb(var(--ro-c-panel))] p-[3px]';

export const tabBtn = `${button} h-7 flex-1 text-xs`;

export const tabActive = 'bg-[rgb(var(--ro-c-panel-raised))] text-[rgb(var(--ro-c-ink))]';

export const tabInactive =
  'text-[rgb(var(--ro-c-muted))] hover:bg-[rgb(var(--ro-c-panel-raised))] hover:text-[rgb(var(--ro-c-ink))]';

export const keyCap = `h-7 min-w-0 flex-1 rounded-[9px] border font-mono text-xs transition-colors duration-120 ${focusRing}`;

export const keyCapActive =
  'border-transparent bg-[rgb(var(--ro-c-accent))] text-[rgb(var(--ro-c-on-accent))] hover:bg-[rgb(var(--ro-c-accent-hover))]';

export const keyCapIdle =
  'border-[rgb(var(--ro-c-line))] bg-[rgb(var(--ro-c-panel-raised))] text-[rgb(var(--ro-c-ink))] hover:bg-[rgb(var(--ro-c-line))]';

export function rangeProgress(value: number, min: number, max: number) {
  const pct = max > min ? Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100)) : 0;
  return { '--range-progress': `${pct}%` } as CSSProperties;
}
