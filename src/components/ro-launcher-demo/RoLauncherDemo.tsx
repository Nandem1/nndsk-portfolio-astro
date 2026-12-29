import { useEffect, useReducer, type Dispatch } from 'react';
import './tokens.css';
import { DemoCenter } from './center/DemoCenter';
import { demoChrome } from './chrome/classes';
import { DemoHeader } from './chrome/DemoHeader';
import { demoReducer, initialDemoState, prepareSteps } from './demo.logic';
import { DemoLogs } from './logs/DemoLogs';
import {
  captureWindowScrollFromPointer,
  usePreservedWindowScrollDispatch,
} from './preserveWindowScroll';
import { DemoServerList } from './rail/DemoServerList';
import type { DemoAction, Preparation } from './types';

export interface RoLauncherDemoProps {
  variant: 'compact' | 'full';
}

/** The preparation goes on even if the player looks at another server. */
function usePrepareTimer(preparation: Preparation | null, dispatch: Dispatch<DemoAction>) {
  useEffect(() => {
    if (!preparation) return;
    const { durationMs } = prepareSteps(preparation)[preparation.stepIndex];
    const timer = window.setTimeout(() => dispatch({ type: 'prepareTick' }), durationMs);
    return () => window.clearTimeout(timer);
  }, [preparation, dispatch]);
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function RoLauncherDemo({ variant }: RoLauncherDemoProps) {
  const [state, dispatchRaw] = useReducer(demoReducer, initialDemoState);
  const dispatch = usePreservedWindowScrollDispatch(dispatchRaw);
  usePrepareTimer(state.preparation, dispatch);

  const full = variant === 'full';

  return (
    <div
      className={demoChrome}
      role="region"
      aria-label="Demo de RO-Launcher"
      onPointerDownCapture={() => captureWindowScrollFromPointer()}
    >
      <DemoHeader />
      <div
        className={`grid grid-cols-1 gap-3 p-3 @min-[44rem]:grid-cols-[13rem_minmax(0,1fr)] ${
          full ? '' : 'max-h-[36rem] overflow-y-auto'
        }`}
      >
        <DemoServerList state={state} dispatch={dispatch} />
        <div className="flex min-w-0 flex-col gap-3">
          <DemoCenter
            state={state}
            dispatch={dispatch}
            full={full}
            onPrepare={() => dispatch({ type: 'prepare', instant: prefersReducedMotion() })}
            onRebuild={() => dispatch({ type: 'rebuild', instant: prefersReducedMotion() })}
          />
          {full && <DemoLogs state={state} dispatch={dispatch} />}
        </div>
      </div>
    </div>
  );
}
