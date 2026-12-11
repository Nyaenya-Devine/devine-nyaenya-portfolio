/**
 * PostCSS configuration for Tailwind CSS v4.
 *
 * v4 moved the PostCSS plugin out of the `tailwindcss` package into
 * `@tailwindcss/postcss`. The old `tailwindcss: {}` entry no longer resolves,
 * and the build fails with "It looks like you're trying to use `tailwindcss`
 * directly as a PostCSS plugin".
 *
 * autoprefixer is dropped deliberately: v4 vendors its own prefixing through
 * Lightning CSS, so keeping both would run two passes over the same output.
 */
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
