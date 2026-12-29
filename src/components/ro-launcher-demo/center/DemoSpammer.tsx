import type { Dispatch } from 'react';
import { caption, card, keyCap, keyCapActive, keyCapIdle } from '../chrome/classes';
import { AdvancedLine, Dial, OptionLine, ToolHeader } from '../chrome/DemoParts';
import { isToolActive } from '../demo.logic';
import { KEY_ROWS } from '../mockData';
import type { DemoAction, DemoState } from '../types';

interface Props {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
}

/** The letter rows sit inset, as on a keyboard. */
const ROW_INSET = ['', '', '', 'px-[5%]', 'px-[15%]'];

export function DemoSpammer({ state, dispatch }: Props) {
  const { spammer } = state;
  const status =
    spammer.keys.length === 0
      ? 'Elige al menos una tecla'
      : isToolActive(state, 'spammer')
        ? `Mantén ${spammer.keys.join(' o ')} en el juego`
        : 'Inactivo';
  const on = [spammer.shift ? 'Shift' : '', spammer.gear ? 'Cambio de equipo' : ''].filter(Boolean);

  return (
    <section className={card} aria-label="Spammer">
      <ToolHeader tool="spammer" name="Spammer" status={status} state={state} dispatch={dispatch} />
      <div className="flex flex-col gap-1" role="group" aria-label="Teclas del Spammer">
        {KEY_ROWS.map((row, index) => (
          <div key={row[0]} className={`flex gap-1 ${ROW_INSET[index]}`}>
            {row.map(key => {
              const active = spammer.keys.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  className={`${keyCap} ${active ? keyCapActive : keyCapIdle}`}
                  onClick={() => dispatch({ type: 'toggleSpammerKey', key })}
                >
                  {key}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <p className={caption}>Con la tecla apretada repite la skill y hace clic donde apuntas.</p>
      <Dial
        label="Espera entre usos"
        value={spammer.delayMs}
        min={16}
        max={50}
        onChange={delayMs => dispatch({ type: 'setSpammer', patch: { delayMs } })}
      />
      <AdvancedLine id="spammer" state={state} dispatch={dispatch} on={on} />
      {state.open.includes('spammer') && (
        <>
          <OptionLine
            title="Sharp Shooting / Focused Arrow Strike"
            text="Mantiene Shift con estas teclas. AutoPot también lo usa mientras tanto."
            checked={spammer.shift}
            disabled={spammer.keys.length === 0}
            onChange={shift => dispatch({ type: 'setSpammer', patch: { shift } })}
          />
          <OptionLine
            title="Cambio de equipo ATK / DEF"
            text="Al mantener la tecla equipa ATK; al soltarla, DEF."
            checked={spammer.gear}
            onChange={gear => dispatch({ type: 'setSpammer', patch: { gear } })}
          />
        </>
      )}
    </section>
  );
}
