import type { ReactNode } from 'react';
import { Icon } from './Icons';

export function Avatar({ name, accent, size = 44 }: { name: string; accent?: boolean; size?: number }) {
  const initials = name
    .split(' ')
    .filter((p) => p[0] && p[0] === p[0].toUpperCase())
    .map((p) => p[0])
    .slice(0, 2)
    .join('');
  return (
    <span className={`avatar ${accent ? 'accent' : ''}`} style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {initials}
    </span>
  );
}

export function TopBar({ title, onBack, right }: { title: string; onBack?: () => void; right?: ReactNode }) {
  return (
    <header className="topbar">
      {onBack ? (
        <button className="icon-btn" onClick={onBack} aria-label="Zurück">
          <Icon name="back" />
        </button>
      ) : (
        <span className="icon-btn ghost" />
      )}
      <h2>{title}</h2>
      {right ?? <span className="icon-btn ghost" />}
    </header>
  );
}

export function Segmented<T extends string>({
  value,
  options,
  onChange
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="segmented" role="tablist">
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          aria-selected={value === o.value}
          className={value === o.value ? 'active' : ''}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
