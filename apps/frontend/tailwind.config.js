"use strict";
/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
        './app/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './lib/**/*.{ts,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                // Neutral scale — light
                background: 'var(--color-background)',
                sidebar: 'var(--color-sidebar)',
                hover: 'var(--color-hover)',
                selected: 'var(--color-selected)',
                border: 'var(--color-border)',
                // Text
                'text-primary': 'var(--color-text-primary)',
                'text-secondary': 'var(--color-text-secondary)',
                'text-tertiary': 'var(--color-text-tertiary)',
                // Accent
                'accent-blue': 'var(--color-accent-blue)',
                'accent-blue-bg': 'var(--color-accent-blue-bg)',
                // Semantic
                red: 'var(--color-red)',
                'red-bg': 'var(--color-red-bg)',
                yellow: 'var(--color-yellow)',
                'yellow-bg': 'var(--color-yellow-bg)',
                green: 'var(--color-green)',
                'green-bg': 'var(--color-green-bg)',
                purple: 'var(--color-purple)',
                'purple-bg': 'var(--color-purple-bg)',
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
                mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
            },
            fontSize: {
                xs: ['11px', { lineHeight: '1.4' }],
                sm: ['12px', { lineHeight: '1.5' }],
                base: ['14px', { lineHeight: '1.6' }],
                md: ['16px', { lineHeight: '1.5', fontWeight: '500' }],
                lg: ['20px', { lineHeight: '1.3', fontWeight: '600' }],
                xl: ['24px', { lineHeight: '1.2', fontWeight: '700' }],
                '2xl': ['30px', { lineHeight: '1.15', fontWeight: '700' }],
            },
            spacing: {
                1: '4px',
                2: '8px',
                3: '12px',
                4: '16px',
                6: '24px',
                8: '32px',
                12: '48px',
                16: '64px',
            },
            borderRadius: {
                none: '0px',
                sm: '3px',
                DEFAULT: '4px',
                md: '4px',
                lg: '6px',
                full: '9999px',
            },
            boxShadow: {
                low: '0 1px 3px rgba(0,0,0,0.06)',
                mid: '0 4px 12px rgba(0,0,0,0.10)',
                high: '0 8px 24px rgba(0,0,0,0.14)',
                overlay: '0 0 0 1px rgba(0,0,0,0.05), 0 8px 24px rgba(0,0,0,0.16)',
                modal: '0 2px 8px rgba(0,0,0,0.08)',
            },
            transitionDuration: {
                micro: '150ms',
                panel: '200ms',
            },
            transitionTimingFunction: {
                DEFAULT: 'ease-out',
            },
            width: {
                sidebar: '240px',
                'comment-panel': '320px',
                'slash-menu': '280px',
            },
        },
    },
    plugins: [],
};
//# sourceMappingURL=tailwind.config.js.map