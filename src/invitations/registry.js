import { lazy } from 'react'

/**
 * Registro central de invitaciones.
 *
 * Para agregar una nueva invitación:
 * 1. Crea la carpeta src/invitations/<slug>/ con su index.jsx y components/
 * 2. Crea la carpeta public/invitations/<slug>/ con sus assets (img/, audio/, etc.)
 * 3. Agrega una entrada aquí abajo con enabled: true
 *
 * Para desactivar una invitación sin borrarla del registro:
 * - Cambia enabled: false (no será accesible por URL ni aparecerá en el panel)
 *
 * Privacidad del portafolio:
 * - Las invitaciones abiertas desde el landing reciben hideGallery: true.
 * - Solo usa portfolioGalleryAllowed: true cuando exista autorización expresa
 *   para publicar las fotografías de la galería.
 */
const invitations = [
    {
        slug: 'plantilla-boda-editorial',
        title: 'Plantilla Boda | Editorial Rojo',
        component: lazy(() => import('./plantilla-boda-editorial/index.jsx')),
        enabled: true,
        isDemo: true,
        portfolioPriority: 1,
        eventType: 'boda',
        rsvpMode: 'whatsapp',
        eventDate: '2027-10-16T17:00:00-06:00',
    },
    {
        slug: 'plantilla-rapunzel-xv',
        title: 'Plantilla XV | Cuento de los Faroles',
        component: lazy(() => import('./plantilla-rapunzel-xv/index.jsx')),
        enabled: true,
        isDemo: true,
        portfolioPriority: 2,
        eventType: 'xv',
        rsvpMode: 'whatsapp',
        eventDate: '2027-03-20T18:00:00-06:00',
    },
    {
        slug: 'plantilla-fiesta-casual',
        title: 'Plantilla | Fiesta Casual',
        component: lazy(() => import('./plantilla-fiesta-casual/index.jsx')),
        enabled: true,
        isDemo: true,
        portfolioPriority: 3,
        eventType: 'cumpleanos',
        rsvpMode: 'whatsapp',
        eventDate: '2026-12-13T21:00:00-06:00',
    },
    {
        slug: 'plantilla-bluey-fiesta',
        title: 'Plantilla | Fiesta Bluey',
        component: lazy(() => import('./plantilla-bluey-fiesta/index.jsx')),
        enabled: true,
        isDemo: true,
        portfolioPriority: 4,
        eventType: 'cumpleanos',
        rsvpMode: 'whatsapp',
        eventDate: '2027-08-15T16:00:00-06:00',
    },
    {
        slug: 'plantilla-minecraft-fiesta',
        title: 'Plantilla | Fiesta Minecraft',
        component: lazy(() => import('./plantilla-minecraft-fiesta/index.jsx')),
        enabled: true,
        isDemo: true,
        portfolioPriority: 5,
        eventType: 'cumpleanos',
        rsvpMode: 'whatsapp',
        eventDate: '2027-09-20T15:00:00-06:00',
    },
    {
        slug: 'kassandra-brian',
        title: 'Nuestra Boda | Kassandra & Brian',
        component: lazy(() => import('./kassandra-brian/index.jsx')),
        enabled: true,
        eventType: 'boda',
        rsvpMode: 'whatsapp',
        portfolioGalleryAllowed: true,
        portfolioCover: '/invitations/kassandra-brian/img/portfolio-cover.png',
        eventDate: '2026-05-30T16:00:00',
    },
    {
        slug: 'melani-marisol',
        title: 'XV Años | Melani Marisol',
        component: lazy(() => import('./melani-marisol/index.jsx')),
        enabled: true,
        isDemo: true,
        eventType: 'xv',
        rsvpMode: 'whatsapp',
        portfolioCover: '/invitations/melani-marisol/img/portfolio-cover.png',
        eventDate: '2026-05-02T19:00:00',
    },

    {
        slug: 'despedida-kass-brian',
        title: 'Despedida de Solteros | Kass & Brian',
        component: lazy(() => import('./despedida-kass-brian/index.jsx')),
        enabled: true,
        eventType: 'despedida',
        rsvpMode: 'whatsapp',
        eventDate: '2026-10-17T19:00:00',
        portfolioPriority: 6,
        portfolioCover: '/invitations/despedida-kass-brian/img/portfolio-cover.png',
    },

    {
        slug: 'isabella',
        title: 'Primera Comunión | Isabella',
        component: lazy(() => import('./isabella/index.jsx')),
        enabled: true,
        eventType: 'primera-comunion',
        rsvpMode: 'supabase',
        portfolioCover: '/invitations/isabella/img/portfolio-cover.png',
        eventDate: '2026-06-27T13:00:00',
    },
    {
        slug: 'erik-shady-bermejo',
        title: 'Primera Comunión y 10 Años | Erik Shady Bermejo',
        component: lazy(() => import('./erik-shady-bermejo/index.jsx')),
        enabled: true,
        eventType: 'primera-comunion',
        rsvpMode: 'mixed',
        portfolioCover: '/invitations/erik-shady-bermejo/img/portfolio-cover.png',
        eventDate: '2026-06-27T12:00:00',
    },
    {
        slug: 'alexa-y-santiago',
        title: 'Celebración | Alexa y Santiago',
        component: lazy(() => import('./alexa-y-santiago/index.jsx')),
        enabled: true,
        eventType: 'primera-comunion',
        rsvpMode: 'supabase',
        eventDate: '2026-06-27T13:00:00',
        excludeFromPortfolio: true,
    },

    {
        slug: 'victoria-rojas',
        title: 'XV Años | Victoria Rojas',
        component: lazy(() => import('./victoria-rojas/index.jsx')),
        enabled: true,
        eventType: 'xv',
        rsvpMode: 'mixed',
        portfolioCover: '/invitations/victoria-rojas/img/portfolio-cover.png',
        eventDate: '2026-07-25T12:00:00',
    },

    {
        slug: 'michel-mtz',
        title: 'XV Años | Michel Mtz Valdez',
        component: lazy(() => import('./michel-mtz/index.jsx')),
        enabled: true,
        eventType: 'xv',
        rsvpMode: 'whatsapp',
        eventDate: '2026-06-27T17:00:00',
        excludeFromPortfolio: true,
    },

    {
        slug: 'maria-loyola',
        title: 'XV Años | María José Loyola Lechuga',
        component: lazy(() => import('./maria-loyola/index.jsx')),
        enabled: true,
        eventType: 'xv',
        rsvpMode: 'mixed',
        portfolioCover: '/invitations/maria-loyola/img/portfolio-cover.png',
        eventDate: '2026-07-25T18:00:00',
    },

    {
        slug: 'jose-raul',
        title: 'XV Años | José Raúl',
        component: lazy(() => import('./jose-raul/index.jsx')),
        enabled: true,
        eventType: 'xv',
        rsvpMode: 'none',
        portfolioCover: '/invitations/jose-raul/img/portfolio-cover.png',
        eventDate: '2026-08-15T14:00:00',
    },

    {
        slug: 'maia-sofia-duran-avila',
        title: 'Mis XV | Maia Sofía Durán Ávila',
        component: lazy(() => import('./maia-sofia-duran-avila/index.jsx')),
        enabled: true,
        eventType: 'xv',
        rsvpMode: 'mixed',
        portfolioCover: '/invitations/maia-sofia-duran-avila/img/portfolio-cover.png',
        eventDate: '2026-07-24T19:00:00-06:00',
    },

    {
        slug: 'andre-joel',
        title: 'Bautizo | Andre Joel',
        component: lazy(() => import('./andre-joel/index.jsx')),
        enabled: true,
        eventType: 'bautizo',
        rsvpMode: 'none',
        portfolioCover: '/invitations/andre-joel/img/portfolio-cover.png',
        eventDate: '2026-07-18T15:30:00',
    },

    {
        slug: 'boda-lorena-y-arturo',
        title: 'Nuestra Boda | Lorena & Arturo',
        component: lazy(() => import('./boda-lorena-y-arturo/index.jsx')),
        enabled: true,
        eventType: 'boda',
        rsvpMode: 'whatsapp',
        portfolioCover: '/invitations/boda-lorena-y-arturo/img/og-preview.webp',
        eventDate: '2026-08-08T19:00:00',
    },

    {
        slug: 'hannia',
        title: 'Fiesta de Hannia | 23 años',
        component: lazy(() => import('./hannia/index.jsx')),
        enabled: true,
        eventType: 'cumpleanos',
        rsvpMode: 'supabase',
        portfolioCover: '/invitations/hannia/img/portfolio-cover.png',
        eventDate: '2026-07-20T15:00:00-06:00',
    },

    {
        slug: 'daniela-itzel',
        title: 'Mis XV | Daniela Itzel',
        component: lazy(() => import('./daniela-itzel/index.jsx')),
        enabled: true,
        eventType: 'xv',
        rsvpMode: 'mixed',
        portfolioCover: '/invitations/daniela-itzel/img/portfolio-cover.png',
        eventDate: '2026-08-22T17:00:00-06:00',
    },

    {
        slug: 'angelica-y-salvador',
        title: 'Nuestra Boda | Yatzel & Salvador',
        component: lazy(() => import('./angelica-y-salvador/index.jsx')),
        enabled: true,
        eventType: 'boda',
        rsvpMode: 'mixed',
        portfolioCover: '/invitations/angelica-y-salvador/img/portfolio-cover.png',
        eventDate: '2026-08-22T19:00:00-06:00',
    },

    {
        slug: 'boda-pamela-y-alfredo',
        title: 'Nuestra Boda | Pamela & Alfredo',
        component: lazy(() => import('./boda-pamela-y-alfredo/index.jsx')),
        enabled: true,
        eventType: 'boda',
        rsvpMode: 'mixed',
        portfolioCover: '/invitations/boda-pamela-y-alfredo/img/portfolio-cover.png',
        eventDate: '2027-01-08T17:00:00-06:00',
    },

    {
        slug: 'xv-anos-kimberly-judith',
        title: 'XV Años | Kimberly Judith',
        component: lazy(() => import('./xv-anos-kimberly-judith/index.jsx')),
        enabled: true,
        eventType: 'xv',
        rsvpMode: 'none',
        portfolioCover: '/invitations/xv-anos-kimberly-judith/img/portfolio-cover.png',
        eventDate: '2026-08-29T00:00:00-06:00',
    },

    {
        slug: 'baby-ernesto',
        title: 'Baby Shower | Baby Ernesto',
        component: lazy(() => import('./baby-ernesto/index.jsx')),
        enabled: true,
        eventType: 'babyshower',
        rsvpMode: 'whatsapp',
        portfolioCover: '/invitations/baby-ernesto/img/portfolio-cover.png',
        eventDate: '2026-09-12T17:00:00-06:00',
    },

    {
        slug: 'gretel-y-geraldine',
        title: 'XV Años | Gretel y Geraldine',
        component: lazy(() => import('./gretel-y-geraldine/index.jsx')),
        enabled: true,
        eventType: 'xv',
        rsvpMode: 'none',
        portfolioCover: '/invitations/gretel-y-geraldine/img/portfolio-cover.png',
        eventDate: '2026-12-05T13:00:00-06:00',
    },

    {
        slug: 'eiza-camila',
        title: 'Mis XV | Eiza Camila',
        component: lazy(() => import('./eiza-camila/index.jsx')),
        enabled: true,
        eventType: 'xv',
        rsvpMode: 'mixed',
        portfolioCover: '/invitations/eiza-camila/img/portfolio-cover.png',
        eventDate: '2026-09-19T18:00:00-06:00',
    },

    {
        slug: 'ivanna-flores',
        title: 'Mis XV | Ivanna Flores',
        component: lazy(() => import('./ivanna-flores/index.jsx')),
        enabled: true,
        eventType: 'xv',
        rsvpMode: 'whatsapp',
        portfolioCover: '/invitations/ivanna-flores/img/portfolio-cover.png',
        eventDate: '2026-09-26T19:00:00-06:00',
    },

    {
        slug: 'vero-y-juan',
        title: 'Bodas de Plata | Vero y Juan',
        component: lazy(() => import('./vero-y-juan/index.jsx')),
        enabled: true,
        eventType: 'boda',
        rsvpMode: 'none',
        eventDate: '2026-12-26T15:00:00-06:00',
    },

    {
        slug: 'plantilla-boda-mexicana',
        title: 'Plantilla Boda | Mexicana Artesanal',
        component: lazy(() => import('./plantilla-boda-mexicana/index.jsx')),
        enabled: true,
        isDemo: true,
        portfolioPriority: 7,
        eventType: 'boda',
        rsvpMode: 'whatsapp',
        eventDate: '2026-10-18T17:00:00-06:00',
    },

    {
        slug: 'menu-desayunos',
        title: 'Menú de desayunos | Raíz',
        component: lazy(() => import('./menu-desayunos/index.jsx')),
        enabled: true,
        eventType: 'menu',
        rsvpMode: 'none',
        excludeFromPortfolio: true,
    },

    {
        slug: 'carlos-juaquin',
        title: 'Bautizo | Carlos Joaquín',
        component: lazy(() => import('./carlos-juaquin/index.jsx')),
        enabled: true,
        eventType: 'bautizo',
        rsvpMode: 'whatsapp',
        eventDate: '2026-12-05T15:00:00',
    },

    {
        slug: 'bautizo-pequeno-heroe',
        title: 'Bautizo y primer cumpleaños | Alejandro',
        component: lazy(() => import('./bautizo-pequeno-heroe/index.jsx')),
        enabled: true,
        excludeFromPortfolio: true,
        eventType: 'bautizo',
        rsvpMode: 'whatsapp',
        eventDate: '2027-01-09',
    },

    {
        slug: 'fiesta-rebeca',
        title: 'Fiesta de Rebeca · Bellota',
        component: lazy(() => import('./fiesta-rebeca/index.jsx')),
        enabled: true,
    },

]

// Solo invitaciones activas
const activeInvitations = invitations.filter((inv) => inv.enabled)

export const getDefaultInvitation = () =>
    activeInvitations.find((inv) => inv.isDefault) || activeInvitations[0]

export const getInvitationBySlug = (slug) =>
    activeInvitations.find((inv) => inv.slug === slug)

export default activeInvitations
