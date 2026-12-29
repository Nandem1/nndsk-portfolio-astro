import { useEffect, useRef, type Dispatch, type ReactNode } from 'react';
import type { DemoAction, DemoMenuId } from '../types';

interface Props {
  id: DemoMenuId;
  open: boolean;
  label: string;
  triggerClass: string;
  trigger: ReactNode;
  align?: 'left' | 'right';
  dispatch: Dispatch<DemoAction>;
  children: ReactNode;
}

/** A button that opens a short list of actions. */
export function DemoMenu({
  id,
  open,
  label,
  triggerClass,
  trigger,
  align = 'left',
  dispatch,
  children,
}: Props) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => dispatch({ type: 'setMenu', menu: null });
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, dispatch]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        className={triggerClass}
        aria-label={label}
        aria-expanded={open}
        onClick={() => dispatch({ type: 'setMenu', menu: open ? null : id })}
      >
        {trigger}
      </button>
      {open && (
        <div
          className={`absolute top-full z-10 mt-1 flex min-w-44 flex-col rounded-[9px] border border-[rgb(var(--ro-c-line))] bg-[rgb(var(--ro-c-panel))] p-1 shadow-lg ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

interface ItemProps {
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}

export function DemoMenuItem({ disabled, onClick, children }: ItemProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="rounded-[7px] px-2.5 py-1.5 text-left hover:bg-[rgb(var(--ro-c-panel-raised))] disabled:pointer-events-none disabled:text-[rgb(var(--ro-c-outline))]"
    >
      {children}
    </button>
  );
}
