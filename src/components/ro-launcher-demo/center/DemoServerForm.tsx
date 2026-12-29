import type { Dispatch } from 'react';
import { btnGhost, btnSave, caption, card, heading, selectFace } from '../chrome/classes';
import { DEMO_RUNNERS, getServerById } from '../mockData';
import type { DemoAction, DemoState, RunnerId } from '../types';

interface Props {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
}

/** The part of the server form that matters here: which runner the server uses. */
export function DemoServerForm({ state, dispatch }: Props) {
  const server = getServerById(state.selectedServerId);
  return (
    <section className={card} aria-label="Editar servidor">
      <p className={heading}>Editar servidor</p>
      <p>{server.name}</p>
      <label className="flex min-w-0 flex-col items-start gap-1">
        <span className={caption}>Runner de este servidor</span>
        <select
          className={`${selectFace} max-w-full`}
          value={state.draftRunnerId}
          onChange={event =>
            dispatch({ type: 'setDraftRunner', runnerId: event.target.value as RunnerId })
          }
        >
          {DEMO_RUNNERS.map(runner => (
            <option key={runner.id} value={runner.id}>
              {runner.name}
            </option>
          ))}
        </select>
        <span className={caption}>
          Cada runner tiene su propio entorno. Cambiarlo no modifica el anterior.
        </span>
      </label>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          className={btnGhost}
          onClick={() => dispatch({ type: 'closeServerForm', save: false })}
        >
          Cancelar
        </button>
        <button
          type="button"
          className={btnSave}
          onClick={() => dispatch({ type: 'closeServerForm', save: true })}
        >
          Guardar
        </button>
      </div>
    </section>
  );
}
