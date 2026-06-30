/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:       "#2563EB",
        primaryHover:  "#1D4ED8",
        indigo:        "#4F46E5",
        success:       "#22C55E",
        orange:        "#F59E0B",
        danger:        "#EF4444",
        pageBg:        "#F8FAFC",
        cardBg:        "#FFFFFF",
        textPrimary:   "#0F172A",
        textSecondary: "#475569",
        border:        "#E2E8F0",
        lightBlue:     "#DBEAFE",
        lightGreen:    "#DCFCE7",
        lightOrange:   "#FEF3C7",
        lightPurple:   "#EDE9FE",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
