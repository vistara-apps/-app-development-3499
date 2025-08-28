/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "hsl(210, 80%, 50%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        accent: {
          DEFAULT: "hsl(160, 70%, 45%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        background: "hsl(220, 20%, 98%)",
        surface: "hsl(220, 20%, 100%)",
        foreground: "hsl(220, 20%, 10%)",
        muted: {
          DEFAULT: "hsl(220, 20%, 96%)",
          foreground: "hsl(220, 20%, 30%)",
        },
        border: "hsl(220, 20%, 90%)",
        input: "hsl(220, 20%, 90%)",
        ring: "hsl(210, 80%, 50%)",
        destructive: {
          DEFAULT: "hsl(0, 84%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
      },
      spacing: {
        sm: "8px",
        md: "12px",
        lg: "20px",
        xl: "32px",
      },
      boxShadow: {
        card: "0 8px 24px hsla(0, 0%, 0%, 0.12)",
        modal: "0 20px 40px hsla(0, 0%, 0%, 0.2)",
      },
      animation: {
        "fade-in": "fadeIn 250ms cubic-bezier(0.22,1,0.36,1)",
        "slide-in": "slideIn 250ms cubic-bezier(0.22,1,0.36,1)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
}