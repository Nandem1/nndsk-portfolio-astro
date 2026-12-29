import { caption } from './classes';

export function DemoHeader() {
  return (
    <header className="flex h-9 shrink-0 items-center justify-between px-4 pt-1">
      <p className="text-[15px] font-semibold">
        <span className="text-[rgb(var(--ro-c-accent))]">RO</span>-Launcher
      </p>
      <p className={caption}>Demo</p>
    </header>
  );
}
