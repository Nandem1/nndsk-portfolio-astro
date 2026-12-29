import type { Dispatch } from 'react';
import { btnAction, caption, card, fieldFace, selectFace } from '../chrome/classes';
import { AdvancedLine, Dial, KeySelect, OptionLine, ToolHeader } from '../chrome/DemoParts';
import { isToolActive } from '../demo.logic';
import { DEMO_VITALS, POT_KEYS } from '../mockData';
import type { DemoAction, DemoState } from '../types';

interface Props {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
}

interface GaugeProps {
  label: string;
  current: number;
  max: number;
  shown: boolean;
  fill: string;
}

function Gauge({ label, current, max, shown, fill }: GaugeProps) {
  const percent = shown ? Math.round((current / max) * 100) : 0;
  return (
    <div className="flex flex-col gap-1">
      <div className={`flex justify-between ${caption}`}>
        <span>{label}</span>
        <span className="font-mono">{shown ? `${current} / ${max} (${percent}%)` : '— / —'}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-[rgb(var(--ro-c-panel-raised))]">
        <div className={`h-full rounded-full ${fill}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

interface ThresholdProps {
  label: 'HP' | 'SP';
  percent: number;
  potKey: string;
  onPercent: (value: number) => void;
  onKey: (key: string) => void;
}

function Threshold({ label, percent, potKey, onPercent, onKey }: ThresholdProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="min-w-0 flex-1">Usar poción con {label} por debajo de</span>
      {/* Like the desktop field, it commits when the player leaves it, not on every key. */}
      <input
        key={percent}
        type="text"
        inputMode="numeric"
        defaultValue={percent}
        aria-label={`% de ${label}`}
        className={`${fieldFace} w-14 shrink-0 px-3`}
        onKeyDown={event => {
          if (event.key === 'Enter') event.currentTarget.blur();
        }}
        onBlur={event => {
          const typed = event.target.value.trim();
          event.target.value = String(percent);
          if (/^\d+$/.test(typed)) onPercent(Number(typed));
        }}
      />
      <span className={caption}>%</span>
      <KeySelect
        label={`Tecla de la poción de ${label}`}
        value={potKey}
        keys={POT_KEYS}
        className={`${selectFace} w-[76px] shrink-0`}
        onChange={onKey}
      />
    </div>
  );
}

export function DemoAutopot({ state, dispatch }: Props) {
  const { autopot } = state;
  const active = isToolActive(state, 'autopot');
  const set = (patch: Partial<DemoState['autopot']>) => dispatch({ type: 'setAutopot', patch });

  return (
    <section className={card} aria-label="AutoPot">
      <ToolHeader
        tool="autopot"
        name="AutoPot"
        status={active ? 'Activo' : 'Inactivo'}
        state={state}
        dispatch={dispatch}
      />
      <Gauge
        label="HP"
        current={DEMO_VITALS.hp}
        max={DEMO_VITALS.maxHp}
        shown={active}
        fill="bg-[rgb(var(--ro-c-bad))]"
      />
      <Gauge
        label="SP"
        current={DEMO_VITALS.sp}
        max={DEMO_VITALS.maxSp}
        shown={active}
        fill="bg-[rgb(var(--ro-c-info))]"
      />
      <Threshold
        label="HP"
        percent={autopot.hpPercent}
        potKey={autopot.hpKey}
        onPercent={hpPercent => set({ hpPercent })}
        onKey={hpKey => set({ hpKey })}
      />
      <Threshold
        label="SP"
        percent={autopot.spPercent}
        potKey={autopot.spKey}
        onPercent={spPercent => set({ spPercent })}
        onKey={spKey => set({ spKey })}
      />
      <AdvancedLine
        id="autopot"
        state={state}
        dispatch={dispatch}
        on={autopot.proactive ? ['Modo proactivo'] : []}
      />
      {state.open.includes('autopot') && (
        <>
          <OptionLine
            title="Modo proactivo"
            text="Usa la poción un poco antes. Ayuda si tienes mucha latencia."
            checked={autopot.proactive}
            onChange={proactive => set({ proactive })}
          />
          <Dial
            label="Lectura cada"
            value={autopot.delayMs}
            min={10}
            max={200}
            onChange={delayMs => set({ delayMs })}
          />
          <div className="flex items-center gap-2">
            <span className="min-w-0 flex-1">Perfil de memoria</span>
            <button type="button" disabled className={btnAction}>
              Auto
            </button>
            <button type="button" disabled className={btnAction}>
              Encontrar...
            </button>
          </div>
        </>
      )}
    </section>
  );
}
