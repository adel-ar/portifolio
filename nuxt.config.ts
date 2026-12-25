// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
    runtimeConfig: {
        backendUrl: ''
    },
    devtools: { enabled: true },
    compatibilityDate: '2026-12-23',
    components: true,

    css: ['@/assets/css/reset.css', '@/assets/css/global.css'],
    routeRules: {
        '/**': {
            headers: {
                'X-Content-Type-Options': 'nosniff',
                'X-Frame-Options': 'DENY',
                'Referrer-Policy': 'strict-origin-when-cross-origin',
                'Permissions-Policy': 'geolocation=(self)'
            }
        }
    },
    app: {
        baseURL: '/',
        head: {
            title: 'Portifolio',
            htmlAttrs: {
                lang: 'en'
            },
            meta: [
                { charset: 'utf-8' },
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                // { hid: 'description', name: 'description', content: '' },
                { name: 'format-detection', content: 'telephone=no' }
            ],
            link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
        }
    }

    // app:{
    //   baseURL:process.env.NODE_ENV ==='produciont'? '/portifolio/' :'/'
    // }
    // process.env.NODE_ENV ==='produciont'? '/portifolio/' :'/'
    // router: {
    //   base: '/app/'
    // }
});
