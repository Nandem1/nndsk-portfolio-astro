import type { Dispatch } from 'react';
import {
  btnGhost,
  btnLarge,
  btnPrimary,
  caption,
  card,
  heading,
  textMuted,
} from '../chrome/classes';
import { IconEllipsis } from '../chrome/DemoIcons';
import { DemoMenu, DemoMenuItem } from '../chrome/DemoMenu';
import { Disclosure, Dot, Notice } from '../chrome/DemoParts';
import {
  environmentNotices,
  isPreparing,
  prepareSteps,
  runnerIdOf,
  standingOf,
} from '../demo.logic';
import { getRunnerById, getServerById } from '../mockData';
import type { DemoAction, DemoState, Preparation } from '../types';
import { DemoTools } from './DemoTools';

interface Props {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
  full: boolean;
  onPrepare: () => void;
  onRebuild: () => void;
}

function Progress({ preparation }: { preparation: Preparation }) {
  const { step, percent, durationMs } = prepareSteps(preparation)[preparation.stepIndex];
  return (
    <div className="flex flex-col gap-2">
      <div className={`flex justify-between gap-2 ${caption}`}>
        <span className="truncate">{step}</span>
        <span className="shrink-0 tabular-nums">{percent}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[rgb(var(--ro-c-accent)/0.2)]">
        <div
          className="ro-demo-progress-fill h-full rounded-full bg-[rgb(var(--ro-c-accent))]"
          style={{
            width: `${percent}%`,
            transition: `width ${durationMs}ms cubic-bezier(0.33, 0, 0.2, 1)`,
          }}
        />
      </div>
    </div>
  );
}

/** The selected server: how it is, what to do next and its tools. */
export function DemoServerCard({ state, dispatch, full, onPrepare, onRebuild }: Props) {
  const server = getServerById(state.selectedServerId);
  const standing = standingOf(state, server);
  const preparing = isPreparing(state, server);
  const playing = standing === 'playing';
  const runner = getRunnerById(runnerIdOf(state, server)).name;
  const notices = environmentNotices(state, server);
  const status = playing
    ? 'En juego'
    : `${standing === 'ready' ? 'Listo para jugar' : 'Falta preparar'} · ${runner}`;
  const showSlot = full || standing === 'unprepared';

  return (
    <section className={card} aria-label={server.name}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="min-w-48 flex-1">
          <p className={heading}>{server.name}</p>
          <div className="mt-1 flex min-h-6 flex-wrap items-center gap-x-2">
            <span className="flex min-w-0 items-center gap-2">
              <Dot tone={standing === 'unprepared' ? 'warn' : 'ok'} />
              <span className={`truncate ${textMuted}`} role="status">
                {status}
              </span>
            </span>
            {notices.length > 0 && standing === 'ready' && (
              <Disclosure id="environment" state={state} dispatch={dispatch}>
                Avisos del entorno ({notices.length})
              </Disclosure>
            )}
          </div>
        </div>
        <button
          type="button"
          className={btnGhost}
          disabled={state.preparation !== null || playing}
          onClick={() => dispatch({ type: 'editServer' })}
        >
          Editar
        </button>
        {full && (
          <DemoMenu
            id="server"
            open={state.openMenu === 'server'}
            label="Más opciones"
            triggerClass={btnGhost}
            trigger={<IconEllipsis />}
            align="right"
            dispatch={dispatch}
          >
            <DemoMenuItem
              disabled={standing !== 'ready' || state.preparation !== null}
              onClick={onRebuild}
            >
              Rearmar entorno...
            </DemoMenuItem>
          </DemoMenu>
        )}
        {playing ? (
          <button type="button" className={btnLarge} onClick={() => dispatch({ type: 'stop' })}>
            Cerrar juego
          </button>
        ) : (
          <button
            type="button"
            className={btnPrimary}
            disabled={
              state.preparation !== null || (standing === 'ready' && state.playingServerId !== null)
            }
            onClick={standing === 'ready' ? () => dispatch({ type: 'play' }) : onPrepare}
          >
            {preparing ? 'Preparando...' : standing === 'ready' ? 'Jugar' : 'Preparar'}
          </button>
        )}
      </div>

      {showSlot && (
        <div className="flex min-h-[53px] flex-col justify-center border-t border-[rgb(var(--ro-c-line-soft))] pt-3">
          {preparing && state.preparation ? (
            <Progress preparation={state.preparation} />
          ) : standing === 'unprepared' ? (
            <Notice>
              <span className="min-w-0 flex-1">
                Hay que preparar este servidor antes de jugar. Se descarga e instala lo que falte.
              </span>
            </Notice>
          ) : (
            <DemoTools state={state} dispatch={dispatch} />
          )}
        </div>
      )}

      {standing === 'ready' &&
        state.open.includes('environment') &&
        notices.map(notice => (
          <div key={notice.title} className="flex items-start gap-3">
            <span className="flex pt-1.5">
              <Dot tone="warn" />
            </span>
            <div className={caption}>
              <p className="text-[13px] leading-5 text-[rgb(var(--ro-c-ink))]">{notice.title}</p>
              <p className="text-[rgb(var(--ro-c-warn))]">Recomendación de compatibilidad</p>
              <p>{notice.message}</p>
              <p>{notice.advice}</p>
            </div>
          </div>
        ))}
    </section>
  );
}
