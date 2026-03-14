interface AvatarProps {
    name: string;
    avatarUrl?: string;
    size?: number;
    color?: string;
}
export declare function Avatar({ name, avatarUrl, size, color }: AvatarProps): import("react").JSX.Element;
type BadgeVariant = 'default' | 'green' | 'yellow' | 'red' | 'blue' | 'purple';
export declare function Badge({ children, variant, }: {
    children: React.ReactNode;
    variant?: BadgeVariant;
}): import("react").JSX.Element;
import { InputHTMLAttributes } from 'react';
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string;
    label?: string;
}
export declare const Input: import("react").ForwardRefExoticComponent<InputProps & import("react").RefAttributes<HTMLInputElement>>;
export {};
//# sourceMappingURL=index.d.ts.map