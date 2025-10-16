// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
  app: {
    head: {
      title: 'Тренажер таблицы умножения',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Детский тренажер таблицы умножения на Nuxt' }
      ]
    }
  },
  css: ['~/assets/main.css']
})


