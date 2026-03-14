import { ButtonHTMLAttributes } from 'react';
type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'icon';
type Size = 'xs' | 'sm' | 'md' | 'lg';
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    size?: Size;
}
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export {};
//# sourceMappingURL=Button.d.ts.map