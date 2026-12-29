import { useLayoutEffect, useRef, type Dispatch } from 'react';
import { btnGhost, caption } from '../chrome/classes';
import { Disclosure } from '../chrome/DemoParts';
import type { DemoAction, DemoState } from '../types';

interface Props {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
}

/** One line with the latest news, or the whole log. */
export function DemoLogs({ state, dispatch }: Props) {
  const list = useRef<HTMLDivElement>(null);
  const { logs } = state;
  const open = state.open.includes('logs');

  useLayoutEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [logs, open]);

  return (
    <section
      className="flex min-w-0 flex-col gap-2 rounded-[14px] border border-[rgb(var(--ro-c-line-soft))] bg-[rgb(var(--ro-c-panel))] px-[18px] py-2"
      aria-label="Registro"
    >
      <div className="flex items-center gap-3">
        <p className="font-semibold">Registro</p>
        <p className={`min-w-0 flex-1 truncate font-mono ${caption}`}>{open ? '' : logs.at(-1)}</p>
        {open && logs.length > 0 && (
          <button
            type="button"
            className={btnGhost}
            onClick={() => dispatch({ type: 'clearLogs' })}
          >
            Limpiar
          </button>
        )}
        <Disclosure id="logs" state={state} dispatch={dispatch}>
          {open ? 'Cerrar' : 'Abrir'}
        </Disclosure>
      </div>
      {open && (
        <div
          ref={list}
          className={`mb-2 h-40 overflow-y-auto overscroll-contain rounded-[9px] bg-[rgb(var(--ro-c-field))] p-3 font-mono ${caption}`}
        >
          {logs.length === 0
            ? 'Todavía no hay nada que contar.'
            : logs.map((line, index) => (
                <p key={`${index}-${line}`} className="break-words">
                  {line}
                </p>
              ))}
        </div>
      )}
    </section>
  );
}
