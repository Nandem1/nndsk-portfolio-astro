import type { Dispatch } from 'react';
import { btnAction, btnGhost, caption, card, selectFace } from '../chrome/classes';
import { IconChevron, IconClose, IconPlus } from '../chrome/DemoIcons';
import { KeySelect, ToolHeader } from '../chrome/DemoParts';
import { hasWhatItNeeds } from '../demo.logic';
import { ALL_KEYS, BUFF_PRESETS } from '../mockData';
import type { DemoAction, DemoState } from '../types';

interface Props {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
}

export function DemoAutobuff({ state, dispatch }: Props) {
  const rules = state.autobuffRules;
  const presetsOpen = state.open.includes('presets') || rules.length === 0;

  return (
    <section className={card} aria-label="AutoBuff">
      <ToolHeader
        tool="autobuff"
        name="AutoBuff"
        status={
          hasWhatItNeeds(state, 'autobuff') ? '0 estados detectados' : 'Activa al menos un buff'
        }
        state={state}
        dispatch={dispatch}
      />

      {rules.length > 0 && (
        <div>
          <button
            type="button"
            className={btnAction}
            aria-expanded={presetsOpen}
            onClick={() => dispatch({ type: 'toggleDisclosure', id: 'presets' })}
          >
            {presetsOpen ? <IconChevron up /> : <IconPlus />}
            {presetsOpen ? 'Ocultar catálogo' : 'Agregar buff'}
          </button>
        </div>
      )}

      {presetsOpen &&
        BUFF_PRESETS.map(({ group, presets }) => (
          <div key={group} className="flex flex-wrap items-center gap-1">
            <span className={`w-[72px] ${caption}`}>{group}</span>
            {presets.map(preset => (
              <button
                key={preset.statusId}
                type="button"
                className={btnAction}
                disabled={rules.some(rule => rule.statusId === preset.statusId)}
                onClick={() => dispatch({ type: 'addBuff', preset })}
              >
                {preset.label}
              </button>
            ))}
          </div>
        ))}

      {rules.length > 0 && (
        <ul className="flex flex-col gap-2" aria-label="Buffs">
          {rules.map(rule => (
            <li key={rule.statusId} className="flex items-center gap-2">
              <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  className="shrink-0"
                  checked={rule.enabled}
                  onChange={event =>
                    dispatch({
                      type: 'setBuff',
                      statusId: rule.statusId,
                      patch: { enabled: event.target.checked },
                    })
                  }
                />
                <span className="truncate">{rule.label}</span>
              </label>
              <span className={`shrink-0 ${caption}`}>Estado {rule.statusId}</span>
              <KeySelect
                label={`Tecla de ${rule.label}`}
                value={rule.key}
                keys={ALL_KEYS}
                className={`${selectFace} w-[76px] shrink-0`}
                onChange={key =>
                  dispatch({ type: 'setBuff', statusId: rule.statusId, patch: { key } })
                }
              />
              <button
                type="button"
                className={btnGhost}
                aria-label={`Quitar ${rule.label}`}
                onClick={() => dispatch({ type: 'removeBuff', statusId: rule.statusId })}
              >
                <IconClose />
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className={caption}>Activa cada buff y elige la tecla donde lo tienes en el juego.</p>
    </section>
  );
}
