// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "@nuxt/eslint",
    "@nuxt/fonts",
    "dragon-editor",
    "nuxt-auth-utils",
    "nuxt-authorization",
    "nuxt-echarts",
    "nuxt-http-client-hints",
    "nuxt-charts",
    "nuxt-security",
    "@pinia/nuxt",
  ],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/main.css"],
  runtimeConfig: {
    apiUrlVk: "",
    apiUrlFs: "",
    apiTokenVk: "",
    apiTokenFs: "",
  },
  typescript: {
    tsConfig: {
      compilerOptions: {
        types: ["node"],
      },
    },
  },
});
