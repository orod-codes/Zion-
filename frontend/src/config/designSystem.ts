// Unified Design System for FMS Platform
export const designSystem = {
  // Brand Colors - Green-toned palette
  colors: {
    primary: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e', // Main brand color
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
    },
    secondary: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
    accent: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e',
    },
    success: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
    },
    warning: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
    },
    error: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
    },
    neutral: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
    }
  },

  // Typography
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace'],
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeight: {
      tight: '1.25',
      normal: '1.5',
      relaxed: '1.75',
    }
  },

  // Spacing
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
  },

  // Border Radius
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px',
  },

  // Shadows
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  },

  // Gradients
  gradients: {
    primary: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
    secondary: 'linear-gradient(135deg, #64748b 0%, #475569 100%)',
    accent: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
    success: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
    warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  },

  // Component Styles
  components: {
    card: {
      background: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '1rem',
      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    },
    button: {
      primary: {
        background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
        color: '#ffffff',
        borderRadius: '0.5rem',
        padding: '0.75rem 1.5rem',
        fontWeight: '600',
        transition: 'all 0.2s ease-in-out',
        hover: {
          transform: 'translateY(-1px)',
          boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
        }
      },
      secondary: {
        background: 'rgba(255, 255, 255, 0.9)',
        color: '#374151',
        border: '1px solid #e5e7eb',
        borderRadius: '0.5rem',
        padding: '0.75rem 1.5rem',
        fontWeight: '500',
        transition: 'all 0.2s ease-in-out',
        hover: {
          background: '#f9fafb',
          borderColor: '#d1d5db',
        }
      }
    },
    input: {
      background: 'rgba(255, 255, 255, 0.9)',
      border: '1px solid #d1d5db',
      borderRadius: '0.5rem',
      padding: '0.75rem 1rem',
      focus: {
        borderColor: '#22c55e',
        boxShadow: '0 0 0 3px rgba(34, 197, 94, 0.1)',
      }
    }
  },

  // Layout
  layout: {
    maxWidth: '1280px',
    sidebar: {
      width: '280px',
      collapsedWidth: '80px',
    },
    header: {
      height: '80px',
    }
  }
};

// Role-specific color schemes
export const roleColors = {
  cooperative: {
    primary: designSystem.colors.primary,
    accent: designSystem.colors.accent,
    gradient: designSystem.gradients.primary,
  },
  ngo: {
    primary: designSystem.colors.primary,
    accent: designSystem.colors.accent,
    gradient: designSystem.gradients.primary,
  },
  government: {
    primary: designSystem.colors.primary,
    accent: designSystem.colors.accent,
    gradient: designSystem.gradients.primary,
  },
  researcher: {
    primary: designSystem.colors.primary,
    accent: designSystem.colors.accent,
    gradient: designSystem.gradients.primary,
  },
  farmer: {
    primary: designSystem.colors.primary,
    accent: designSystem.colors.accent,
    gradient: designSystem.gradients.primary,
  },
  supervisor: {
    primary: designSystem.colors.primary,
    accent: designSystem.colors.accent,
    gradient: designSystem.gradients.primary,
  },
  investor: {
    primary: designSystem.colors.primary,
    accent: designSystem.colors.accent,
    gradient: designSystem.gradients.primary,
  },
  buyer: {
    primary: designSystem.colors.primary,
    accent: designSystem.colors.accent,
    gradient: designSystem.gradients.primary,
  },
  admin: {
    primary: designSystem.colors.primary,
    accent: designSystem.colors.accent,
    gradient: designSystem.gradients.primary,
  }
};

export default designSystem;
