/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        scrollLeft: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        scrollRight: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        itemIn: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        ping: {
          "75%, 100%": {
            transform: "scale(1.65)",
            opacity: "0",
          },
        },
      },
      animation: {
        "scroll-left": "scrollLeft 28s linear infinite",
        "scroll-right": "scrollRight 32s linear infinite",
        "item-in": "itemIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        ping: "ping 2.4s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
}
