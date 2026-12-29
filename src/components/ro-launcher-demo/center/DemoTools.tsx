import type { Dispatch } from 'react';
import { btnAction, caption, textMuted, textOk } from '../chrome/classes';
import { IconCheck, IconChevron, IconPlus } from '../chrome/DemoIcons';
import { DemoMenu, DemoMenuItem } from '../chrome/DemoMenu';
import { Disclosure, Notice } from '../chrome/DemoParts';
import { getServerById } from '../mockData';
import type { DemoAction, DemoState } from '../types';

interface Props {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
}

/** What comes with the client: its setup program, its patcher and dgVoodoo. */
export function DemoTools({ state, dispatch }: Props) {
  const { setup, patcher, client, clientNotices } = getServerById(state.selectedServerId);
  const installed = state.dgvoodooServers.includes(state.selectedServerId);
  const openProgram = (name: string) => dispatch({ type: 'openProgram', name });

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className={btnAction}
          title={setup}
          onClick={() => openProgram(setup)}
        >
          Configurar gráficos
        </button>
        {patcher && (
          <button
            type="button"
            className={btnAction}
            title={patcher}
            onClick={() => openProgram(patcher)}
          >
            Abrir patcher
          </button>
        )}
        <DemoMenu
          id="dgvoodoo"
          open={state.openMenu === 'dgvoodoo'}
          label={installed ? 'dgVoodoo, instalado' : 'dgVoodoo, no instalado'}
          triggerClass={btnAction}
          trigger={
            <>
              <span className={installed ? textOk : textMuted}>
                {installed ? <IconCheck /> : <IconPlus />}
              </span>
              dgVoodoo
              <IconChevron />
            </>
          }
          dispatch={dispatch}
        >
          <DemoMenuItem onClick={() => dispatch({ type: 'toggleDgvoodoo' })}>
            {installed ? 'Quitar...' : 'Instalar'}
          </DemoMenuItem>
        </DemoMenu>
        <span className={`min-w-0 flex-1 truncate text-right ${caption}`} title={client}>
          {client}
        </span>
        <Disclosure id="client" state={state} dispatch={dispatch}>
          Avisos del cliente ({clientNotices.length})
        </Disclosure>
      </div>
      {state.open.includes('client') && (
        <Notice>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            {clientNotices.map(notice => (
              <p key={notice}>{notice}</p>
            ))}
          </div>
        </Notice>
      )}
    </div>
  );
}
