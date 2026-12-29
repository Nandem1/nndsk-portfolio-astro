import type { Dispatch, ReactNode } from 'react';
import { hasWhatItNeeds, isToolActive, toolsUnavailable } from '../demo.logic';
import type { DemoAction, DemoState, DisclosureId, ToolId } from '../types';
import { btnDisclosure, caption, rangeProgress, textOk } from './classes';
import { IconChevron } from './DemoIcons';
import { DemoToggle } from './DemoToggle';

export type Tone = 'ok' | 'warn' | 'idle';

const DOT: Record<Tone, string> = {
  ok: 'bg-[rgb(var(--ro-c-ok))]',
  warn: 'bg-[rgb(var(--ro-c-warn))]',
  idle: 'bg-[rgb(var(--ro-c-outline))]',
};

export function Dot({ tone }: { tone: Tone }) {
  return <span className={`h-2 w-2 shrink-0 rounded-full ${DOT[tone]}`} aria-hidden />;
}

/** Something the player should read. */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-[11px] bg-[rgb(var(--ro-c-warn)/0.1)] px-3.5 py-2.5">
      <Dot tone="warn" />
      {children}
    </div>
  );
}

interface DisclosureProps {
  id: DisclosureId;
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
  children: ReactNode;
}

/** Opens and closes a part that is only needed now and then. */
export function Disclosure({ id, state, dispatch, children }: DisclosureProps) {
  const open = state.open.includes(id);
  return (
    <button
      type="button"
      className={btnDisclosure}
      aria-expanded={open}
      onClick={() => dispatch({ type: 'toggleDisclosure', id })}
    >
      <IconChevron up={open} />
      {children}
    </button>
  );
}

interface ToolHeaderProps {
  tool: ToolId;
  name: string;
  status: string;
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
}

/** Name, state and switch shared by the three tools. */
export function ToolHeader({ tool, name, status, state, dispatch }: ToolHeaderProps) {
  const unavailable = toolsUnavailable(state);
  const active = isToolActive(state, tool);
  return (
    <div className="flex items-start gap-3">
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold">{name}</p>
        <p className={`truncate ${caption} ${active ? textOk : ''}`}>{unavailable ?? status}</p>
      </div>
      <DemoToggle
        checked={active}
        disabled={unavailable !== null || !hasWhatItNeeds(state, tool)}
        label={name}
        onChange={() => dispatch({ type: 'toggleTool', tool })}
      />
    </div>
  );
}

/** The line that opens what is set once and then left alone. It says what is on in there. */
export function AdvancedLine({
  on,
  ...disclosure
}: Omit<DisclosureProps, 'children'> & { on: string[] }) {
  return (
    <div className="flex items-center gap-2 border-t border-[rgb(var(--ro-c-line-soft))] pt-2">
      <span className="-ml-2">
        <Disclosure {...disclosure}>Opciones avanzadas</Disclosure>
      </span>
      <span className={`min-w-0 flex-1 truncate text-right ${caption} ${textOk}`}>
        {on.join(' · ')}
      </span>
    </div>
  );
}

interface OptionLineProps {
  title: string;
  text: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}

/** A choice in one line. */
export function OptionLine({ title, text, checked, disabled, onChange }: OptionLineProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="min-w-0 flex-1">
        <p>{title}</p>
        <p className={caption}>{text}</p>
      </div>
      <DemoToggle checked={checked} disabled={disabled} label={title} onChange={onChange} />
    </div>
  );
}

interface DialProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export function Dial({ label, value, min, max, onChange }: DialProps) {
  return (
    <label className="flex min-w-0 items-center gap-3">
      <span className={`shrink-0 ${caption}`}>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={event => onChange(Number(event.target.value))}
        className="w-full min-w-0 flex-1"
        style={rangeProgress(value, min, max)}
      />
      <span className={`w-11 shrink-0 text-right font-mono ${caption}`}>{value}ms</span>
    </label>
  );
}

interface KeySelectProps {
  label: string;
  value: string;
  keys: string[];
  className: string;
  onChange: (key: string) => void;
}

export function KeySelect({ label, value, keys, className, onChange }: KeySelectProps) {
  return (
    <select
      aria-label={label}
      className={className}
      value={value}
      onChange={event => onChange(event.target.value)}
    >
      {keys.map(key => (
        <option key={key} value={key}>
          {key}
        </option>
      ))}
    </select>
  );
}
