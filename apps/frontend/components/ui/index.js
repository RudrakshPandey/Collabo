"use strict";
// ─── Avatar ───────────────────────────────────────────────────────────────────
Object.defineProperty(exports, "__esModule", { value: true });
exports.Input = void 0;
exports.Avatar = Avatar;
exports.Badge = Badge;
function Avatar({ name, avatarUrl, size = 28, color }) {
    if (avatarUrl) {
        return (<img src={avatarUrl} alt={name} width={size} height={size} className="rounded-full object-cover flex-shrink-0" style={{ width: size, height: size }}/>);
    }
    return (<div className="rounded-full flex items-center justify-center text-white font-medium flex-shrink-0" style={{
            width: size,
            height: size,
            fontSize: size * 0.42,
            backgroundColor: color ?? 'var(--color-accent-blue)',
        }}>
      {name[0]?.toUpperCase()}
    </div>);
}
const badgeVariants = {
    default: 'bg-hover text-text-secondary',
    green: 'bg-green-bg text-green',
    yellow: 'bg-yellow-bg text-yellow',
    red: 'bg-red-bg text-red',
    blue: 'bg-accent-blue-bg text-accent-blue',
    purple: 'bg-purple-bg text-purple',
};
function Badge({ children, variant = 'default', }) {
    return (<span className={`inline-flex items-center px-2 py-0.5 rounded-sm text-xs font-medium
                  ${badgeVariants[variant]}`}>
      {children}
    </span>);
}
// ─── Input ────────────────────────────────────────────────────────────────────
const react_1 = require("react");
exports.Input = (0, react_1.forwardRef)(({ error, label, className = '', id, ...props }, ref) => {
    return (<div className="flex flex-col gap-1">
        {label && (<label htmlFor={id} className="text-xs text-text-secondary">
            {label}
          </label>)}
        <input ref={ref} id={id} className={`
            h-8 px-2 text-sm rounded border bg-background text-text-primary
            placeholder:text-text-tertiary transition-shadow
            focus:outline-none focus:ring-2
            ${error
            ? 'border-red focus:ring-red/[0.28]'
            : 'border-border focus:ring-accent-blue/[0.28]'}
            ${className}
          `} {...props}/>
        {error && <p className="text-xs text-red">{error}</p>}
      </div>);
});
exports.Input.displayName = 'Input';
//# sourceMappingURL=index.js.map