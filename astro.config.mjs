import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://твой_логин.gitlab.io/territory-without-bullying', // Замени на свой URL
  // Включи оптимизацию изображений
  image: {
    domains: [],
  },
});