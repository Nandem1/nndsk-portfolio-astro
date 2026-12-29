import type { Dispatch } from 'react';
import type { DemoAction, DemoState } from '../types';
import { DemoAutobuff } from './DemoAutobuff';
import { DemoAutopot } from './DemoAutopot';
import { DemoServerCard } from './DemoServerCard';
import { DemoServerForm } from './DemoServerForm';
import { DemoSpammer } from './DemoSpammer';
import { DemoToolTabs } from './DemoToolTabs';

interface Props {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
  full: boolean;
  onPrepare: () => void;
  onRebuild: () => void;
}

export function DemoCenter({ state, dispatch, full, onPrepare, onRebuild }: Props) {
  if (state.page === 'server') return <DemoServerForm state={state} dispatch={dispatch} />;

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <DemoServerCard
        state={state}
        dispatch={dispatch}
        full={full}
        onPrepare={onPrepare}
        onRebuild={onRebuild}
      />
      <DemoToolTabs state={state} dispatch={dispatch} />
      <div
        id="ro-demo-tool-panel"
        role="tabpanel"
        aria-labelledby={`ro-demo-tab-${state.toolView}`}
      >
        {state.toolView === 'combat' ? (
          <div className="grid grid-cols-1 gap-3 @min-[52rem]:grid-cols-2">
            <DemoAutopot state={state} dispatch={dispatch} />
            <DemoSpammer state={state} dispatch={dispatch} />
          </div>
        ) : (
          <DemoAutobuff state={state} dispatch={dispatch} />
        )}
      </div>
    </div>
  );
}
