// tailwind.config.ts
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        heritage: {
          cream: "#F5F5DC",
          ink: "#333333",
          gold: "#B08D57",
        },
      },
      fontFamily: {
        header: ["var(--font-header)"],
        body: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};
