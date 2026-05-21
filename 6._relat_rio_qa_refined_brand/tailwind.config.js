module.exports = {
  content: ["./code.html"],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "primary": "#2db998", // Unipac Green
        "primary-dark": "#1fa383",
        "primary-container": "#79f9d4",
        "on-primary-container": "#004335",
        "secondary": "#333333", // Industrial Charcoal
        "tertiary": "#4b4d4f", // Steel Gray
        "surface": "#f8f9fa", // Canvas background
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f3f4f5",
        "surface-container": "#edeeef",
        "surface-container-high": "#e7e8e9",
        "surface-container-highest": "#e1e3e4",
        "on-surface": "#191c1d",
        "on-surface-variant": "#3d4a44",
        "outline": "#6c7a74",
        "outline-variant": "#bbcac3",
        "error": "#ba1a1a",
        "error-container": "#ffdad6",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",
        "warning": "#e6a100",
        "warning-container": "#fff4d6",
        "on-warning-container": "#805b00"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "sm": "0.125rem",
        "md": "0.375rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "base": "4px",
        "xs": "4px",
        "sm": "8px",
        "md": "16px",
        "lg": "24px",
        "xl": "40px",
        "gutter": "24px",
        "margin-mobile": "16px",
        "margin-desktop": "64px"
      },
      "fontFamily": {
        "sans": ["Inter", "sans-serif"],
        "display": ["Hanken Grotesk", "sans-serif"],
        "mono": ["JetBrains Mono", "monospace"]
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
