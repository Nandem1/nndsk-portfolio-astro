import type { Dispatch } from 'react';
import { caption, rowSelected, serverRow } from '../chrome/classes';
import { Dot, type Tone } from '../chrome/DemoParts';
import { standingOf } from '../demo.logic';
import { DEMO_SERVERS, DEMO_VERSION } from '../mockData';
import type { DemoAction, DemoState, Standing } from '../types';

const STANDING: Record<Standing, { tone: Tone; text: string }> = {
  unprepared: { tone: 'warn', text: 'Falta preparar' },
  ready: { tone: 'ok', text: 'Listo' },
  playing: { tone: 'ok', text: 'En juego' },
};

interface Props {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
}

export function DemoServerList({ state, dispatch }: Props) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <p className={`flex h-8 items-center px-2.5 ${caption}`}>Servidores</p>
      <ul className="flex flex-col gap-1" aria-label="Servidores">
        {DEMO_SERVERS.map(server => {
          const selected = state.selectedServerId === server.id;
          const { tone, text } = STANDING[standingOf(state, server)];
          return (
            <li key={server.id}>
              <button
                type="button"
                aria-pressed={selected}
                className={`${serverRow} ${selected ? rowSelected : ''}`}
                onClick={() => dispatch({ type: 'selectServer', serverId: server.id })}
              >
                <Dot tone={tone} />
                <span className="min-w-0 flex-1">
                  <span className={`block truncate ${selected ? 'font-semibold' : ''}`}>
                    {server.name}
                  </span>
                  <span className={`block truncate ${caption}`}>{text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className={`mt-auto hidden px-2.5 py-2 @min-[44rem]:block ${caption}`}>
        Versión {DEMO_VERSION}
      </p>
    </div>
  );
}
