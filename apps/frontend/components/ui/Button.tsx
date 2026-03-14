import { forwardRef, ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'icon';
type Size = 'xs' | 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantClasses: Record<Variant, string> = {
  primary:   'bg-accent-blue text-white hover:opacity-90 disabled:opacity-50',
  secondary: 'bg-hover text-text-primary hover:bg-selected disabled:opacity-50',
  outline:   'bg-transparent text-text-primary border border-border hover:bg-hover disabled:opacity-50',
  ghost:     'bg-transparent text-text-secondary hover:bg-hover hover:text-text-primary disabled:opacity-50',
  danger:    'bg-red text-white hover:opacity-90 disabled:opacity-50',
  icon:      'bg-transparent text-text-secondary hover:bg-hover hover:text-text-primary disabled:opacity-50 p-1.5',
};

const sizeClasses: Record<Size, string> = {
  xs: 'h-6  px-2   text-xs',
  sm: 'h-7  px-2.5 text-sm',
  md: 'h-8  px-3   text-sm',
  lg: 'h-9  px-4   text-sm',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'secondary', size = 'md', className = '', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center justify-center gap-1.5 rounded font-medium
          transition-all duration-micro select-none whitespace-nowrap
          focus-visible:ring-2 focus-visible:ring-accent-blue
          ${variant !== 'icon' ? sizeClasses[size] : ''}
          ${variantClasses[variant]}
          ${className}
        `}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
