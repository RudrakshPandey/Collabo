// ─── Avatar ───────────────────────────────────────────────────────────────────

interface AvatarProps {
  name: string;
  avatarUrl?: string;
  size?: number;
  color?: string;
}

export function Avatar({ name, avatarUrl, size = 28, color }: AvatarProps) {
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        width={size}
        height={size}
        className="rounded-full object-cover flex-shrink-0"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <div
      className="rounded-full flex items-center justify-center text-white font-medium flex-shrink-0"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.42,
        backgroundColor: color ?? 'var(--color-accent-blue)',
      }}
    >
      {name[0]?.toUpperCase()}
    </div>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────

type BadgeVariant = 'default' | 'green' | 'yellow' | 'red' | 'blue' | 'purple';

const badgeVariants: Record<BadgeVariant, string> = {
  default: 'bg-hover text-text-secondary',
  green:   'bg-green-bg text-green',
  yellow:  'bg-yellow-bg text-yellow',
  red:     'bg-red-bg text-red',
  blue:    'bg-accent-blue-bg text-accent-blue',
  purple:  'bg-purple-bg text-purple',
};

export function Badge({
  children,
  variant = 'default',
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
}) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-sm text-xs font-medium
                  ${badgeVariants[variant]}`}
    >
      {children}
    </span>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────

import { forwardRef, InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, label, className = '', id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={id} className="text-xs text-text-secondary">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={`
            h-8 px-2 text-sm rounded border bg-background text-text-primary
            placeholder:text-text-tertiary transition-shadow
            focus:outline-none focus:ring-2
            ${error
              ? 'border-red focus:ring-red/[0.28]'
              : 'border-border focus:ring-accent-blue/[0.28]'
            }
            ${className}
          `}
          {...props}
        />
        {error && <p className="text-xs text-red">{error}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';
