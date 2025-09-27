/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(222, 47%, 11%)",
        accent: "hsl(222, 47%, 50%)",
        bg: "hsl(222, 84%, 5%)",
        surface: "hsl(222, 47%, 11%)",
        textPrimary: "hsl(0, 0%, 100%)",
        textSecondary: "hsl(0, 0%, 70%)",
        success: "hsl(150, 60%, 50%)",
        warning: "hsl(40, 90%, 50%)",
        danger: "hsl(0, 60%, 50%)",
        green: {
          400: "hsl(150, 60%, 50%)",
          500: "hsl(150, 60%, 45%)",
        },
        blue: {
          400: "hsl(210, 100%, 60%)",
          500: "hsl(210, 100%, 55%)",
        },
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "24px",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        xxl: "32px",
      },
      boxShadow: {
        card: "0 4px 8px hsla(0, 0%, 0%, 0.08)",
        modal: "0 12px 24px hsla(0, 0%, 0%, 0.12)",
      },
    },
  },
  plugins: [],
}