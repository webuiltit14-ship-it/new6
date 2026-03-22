export default {
  plugins: {
    // Explicit CJS config so Vercel/CI always loads theme (shadcn border, etc.)
    tailwindcss: { config: "./tailwind.config.cjs" },
    autoprefixer: {},
  },
};
