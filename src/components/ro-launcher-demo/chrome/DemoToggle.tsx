interface DemoToggleProps {
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange: (checked: boolean) => void;
}

export function DemoToggle({ checked, disabled = false, label, onChange }: DemoToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors duration-120 disabled:cursor-not-allowed disabled:opacity-50 ${
        checked ? 'bg-[rgb(var(--ro-c-ok))]' : 'bg-[rgb(var(--ro-c-line-strong))]'
      }`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-[rgb(var(--ro-c-ink))] ${
          checked ? 'left-[18px]' : 'left-0.5'
        }`}
      />
    </button>
  );
}
