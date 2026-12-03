export type Lang = 'en' | 'es';

export interface ProjectTranslation {
  tag: string;
  status: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: readonly string[];
  actionText: string;
  openAria: string;
}

export interface SiteCopy {
  header: {
    langBannerText: string;
    langBannerCta: string;
    langBannerDismissAria: string;
    linkedinLabel: string;
    linkedinAria: string;
    githubTitle: string;
    langToggleAria: string;
  };
  hero: {
    badge: string;
    title: string;
    description: string;
    disciplines: string;
    edition: string;
  };
  projectsSectionAria: string;
  projects: Record<'nexus' | 'disyuroca' | 'tennis' | 'kairos' | 'expenseAtlas' | 'webdev', ProjectTranslation>;
  connect: {
    eyebrow: string;
    description: string;
    connectLinkedIn: string;
    viewGitHub: string;
  };
  footer: {
    brand: string;
    copyright: string;
    audioNoticeLabel: string;
    audioNoticePrefix: string;
    audioNoticeSuffix: string;
  };
  music: {
    launcherLabel: string;
    launcherAria: string;
    minimizeAria: string;
    playerAria: string;
    soundtrack: string;
    trackCount: string;
    playing: string;
    muteAria: string;
    unmuteAria: string;
    volumeAria: string;
    drawerNoticePrefix: string;
    removalRequest: string;
    seekTitle: string;
    prevAria: string;
    playAria: string;
    pauseAria: string;
    nextAria: string;
    expandAria: string;
    collapseAria: string;
    featuredTrack: string;
  };
}

export const COPY: Record<Lang, SiteCopy> = {
  en: {
    header: {
      langBannerText: '¿Hablas español?',
      langBannerCta: 'Cambiar a Español',
      langBannerDismissAria: 'Dismiss language notice',
      linkedinLabel: 'LinkedIn',
      linkedinAria: 'Connect with Gabriel Vasquez on LinkedIn',
      githubTitle: 'GitHub Profile',
      langToggleAria: 'Switch language to Spanish',
    },
    hero: {
      badge: 'Selected Works & Research',
      title: 'Projects & Repositories',
      description:
        'Specialized projects across macro intelligence environments, athletic training methodologies, and modern web engineering.',
      disciplines: '06 Featured Projects',
      edition: '2026 Edition',
    },
    projectsSectionAria: 'Featured Projects',
    projects: {
      nexus: {
        tag: 'B2B Sourcing · US',
        status: 'Live Site',
        title: 'Nexus Strategic Group LLC',
        subtitle: 'Commercial Product Sourcing & B2B Supply',
        description:
          'US-registered commercial sourcing and B2B supply platform helping businesses, contractors, and retailers source industrial, technical, and workplace products nationwide.',
        highlights: ['Utah LLC', 'Quote-Based B2B', 'Multi-Category Supply'],
        actionText: 'Visit Nexus Strategic',
        openAria: 'Open Nexus Strategic Group LLC website',
      },
      disyuroca: {
        tag: 'Industrial Chemistry',
        status: 'Live Site',
        title: 'DISYUROCA C.A.',
        subtitle: 'Industrial Chemical Solutions Since 2010',
        description:
          'Corporate web platform and product catalog for a Venezuelan industrial chemical manufacturer offering 45+ specialized maintenance formulas across 8 industrial lines.',
        highlights: ['45+ Formulas', '8 Product Lines', '20L · 60L · 208L'],
        actionText: 'Visit DISYUROCA C.A.',
        openAria: 'Open DISYUROCA C.A. website',
      },
      tennis: {
        tag: 'Athletic Science',
        status: 'Live Module',
        title: 'Tennis Performance & Coaching Suite',
        subtitle: 'Player Development & Biomechanics',
        description:
          'Player development methodologies, kinetic chain efficiency diagnostics, and modern tennis training insights.',
        highlights: ['Biomechanics', 'Kinetic Chain', 'Match Analytics'],
        actionText: 'Open Tennis Suite',
        openAria: 'Open Tennis Performance & Coaching Suite',
      },
      kairos: {
        tag: 'Macro Intelligence',
        status: 'In Progress',
        title: 'Kairos Macro Trading Hub',
        subtitle: 'Cross-Asset Macro Terminal',
        description:
          'Cross-asset macro research terminal tracking global liquidity conditions, sovereign yield curves, and central bank balance sheets.',
        highlights: ['Global Liquidity', 'Yield Curves', 'FX Regimes'],
        actionText: 'Access Kairos Hub',
        openAria: 'Open Kairos Macro Trading Hub',
      },
      expenseAtlas: {
        tag: 'FinTech & Telemetry',
        status: 'Live App',
        title: 'Expense Atlas',
        subtitle: 'Multi-Currency FinTech & OCR',
        description:
          'Client-side personal finance telemetry tracking multi-currency expenses, BCV vs. parallel FX rates, bank & crypto wallets, travel budgets, and receipt OCR.',
        highlights: ['Multi-Currency FX', 'Crypto Wallets', 'Receipt OCR'],
        actionText: 'Open Expense Atlas',
        openAria: 'Open Expense Atlas',
      },
      webdev: {
        tag: 'Open Source & Repos',
        status: 'Active Profile',
        title: 'GitHub Profile & Pages',
        subtitle: 'UI/UX & Systems Architecture',
        description:
          'Public repositories, live GitHub Pages deployments, clean UI/UX architectures, reactive state systems, and custom engineering tools.',
        highlights: ['React & TypeScript', 'GitHub Pages', 'Design Systems'],
        actionText: 'Explore GitHub',
        openAria: 'Open GitHub Profile and Repositories',
      },
    },
    connect: {
      eyebrow: 'Connect & Inquire',
      description:
        'Available for quantitative macro research, athletic coaching, and web development consultations.',
      connectLinkedIn: 'Connect on LinkedIn',
      viewGitHub: 'View GitHub',
    },
    footer: {
      brand: 'Gabriel Vasquez · Selected Works',
      copyright: '© 2026 Gabriel Vasquez. All Rights Reserved.',
      audioNoticeLabel: 'Audio Notice:',
      audioNoticePrefix:
        'All music featured in the optional site player belongs exclusively to its respective artists, songwriters, and record labels. Tracks are included strictly for personal, non-commercial listening while browsing—no ownership, monetization, or distribution is claimed or intended. Rights holders may reach out via',
      audioNoticeSuffix: 'for immediate removal.',
    },
    music: {
      launcherLabel: 'Soundtrack',
      launcherAria: 'Open portfolio soundtrack player',
      minimizeAria: 'Minimize music player',
      playerAria: 'Music Player',
      soundtrack: 'Portfolio Soundtrack',
      trackCount: '08 Tracks',
      playing: 'Playing',
      muteAria: 'Mute audio',
      unmuteAria: 'Unmute audio',
      volumeAria: 'Volume',
      drawerNoticePrefix:
        'All rights belong to the respective artists & labels. Personal, non-commercial use only—no distribution intended.',
      removalRequest: 'Removal request',
      seekTitle: 'Seek track',
      prevAria: 'Previous track',
      playAria: 'Play',
      pauseAria: 'Pause',
      nextAria: 'Next track',
      expandAria: 'Expand playlist',
      collapseAria: 'Collapse playlist',
      featuredTrack: 'Featured Track',
    },
  },
  es: {
    header: {
      langBannerText: 'Prefer English?',
      langBannerCta: 'Switch to English',
      langBannerDismissAria: 'Cerrar aviso de idioma',
      linkedinLabel: 'LinkedIn',
      linkedinAria: 'Conectar con Gabriel Vasquez en LinkedIn',
      githubTitle: 'Perfil de GitHub',
      langToggleAria: 'Cambiar idioma a inglés',
    },
    hero: {
      badge: 'Obras Seleccionadas e Investigación',
      title: 'Proyectos y Repositorios',
      description:
        'Proyectos especializados en inteligencia macroeconómica, metodologías de entrenamiento deportivo e ingeniería web moderna.',
      disciplines: '06 Proyectos Destacados',
      edition: 'Edición 2026',
    },
    projectsSectionAria: 'Proyectos Destacados',
    projects: {
      nexus: {
        tag: 'Suministro B2B · EE.UU.',
        status: 'Sitio Activo',
        title: 'Nexus Strategic Group LLC',
        subtitle: 'Abastecimiento Comercial y Suministro B2B',
        description:
          'Plataforma comercial registrada en EE.UU. que ayuda a empresas, contratistas y comercios a abastecerse de productos industriales, técnicos y corporativos.',
        highlights: ['Utah LLC', 'Cotización B2B', 'Multi-Categoría'],
        actionText: 'Visitar Nexus Strategic',
        openAria: 'Abrir sitio de Nexus Strategic Group LLC',
      },
      disyuroca: {
        tag: 'Química Industrial',
        status: 'Sitio Activo',
        title: 'DISYUROCA C.A.',
        subtitle: 'Soluciones Químicas Industriales desde 2010',
        description:
          'Sitio corporativo y catálogo de productos para fabricante venezolano de químicos industriales con más de 45 fórmulas especializadas en 8 líneas de mantenimiento.',
        highlights: ['45+ Fórmulas', '8 Líneas', '20L · 60L · 208L'],
        actionText: 'Visitar DISYUROCA C.A.',
        openAria: 'Abrir sitio de DISYUROCA C.A.',
      },
      tennis: {
        tag: 'Ciencia Deportiva',
        status: 'Módulo Activo',
        title: 'Tennis Performance & Coaching Suite',
        subtitle: 'Desarrollo del Jugador y Biomecánica',
        description:
          'Metodologías de desarrollo del jugador, diagnósticos de eficiencia de la cadena cinética y análisis moderno de entrenamiento de tenis.',
        highlights: ['Biomecánica', 'Cadena Cinética', 'Análisis de Partidos'],
        actionText: 'Abrir Suite de Tenis',
        openAria: 'Abrir Tennis Performance & Coaching Suite',
      },
      kairos: {
        tag: 'Inteligencia Macro',
        status: 'En Desarrollo',
        title: 'Kairos Macro Trading Hub',
        subtitle: 'Terminal Macro Multi-Activo',
        description:
          'Terminal de investigación macro multi-activo que monitorea liquidez global, curvas de rendimiento soberano y balances de bancos centrales.',
        highlights: ['Liquidez Global', 'Curvas de Rendimiento', 'Regímenes FX'],
        actionText: 'Acceder a Kairos Hub',
        openAria: 'Abrir Kairos Macro Trading Hub',
      },
      expenseAtlas: {
        tag: 'FinTech y Telemetría',
        status: 'App Activa',
        title: 'Expense Atlas',
        subtitle: 'FinTech Multi-Moneda y OCR',
        description:
          'Telemetría financiera 100% en el navegador para gastos multi-moneda, tasas BCV vs. paralelo, billeteras bancarias y cripto, presupuestos de viaje y escáner OCR.',
        highlights: ['FX Multi-Moneda', 'Billeteras Cripto', 'Escáner OCR'],
        actionText: 'Abrir Expense Atlas',
        openAria: 'Abrir Expense Atlas',
      },
      webdev: {
        tag: 'Open Source y Repos',
        status: 'Perfil Activo',
        title: 'Perfil y Páginas de GitHub',
        subtitle: 'UI/UX y Arquitectura de Sistemas',
        description:
          'Repositorios públicos, despliegues en GitHub Pages, arquitecturas UI/UX limpias, sistemas de estado reactivo y herramientas web a medida.',
        highlights: ['React y TypeScript', 'GitHub Pages', 'Sistemas de Diseño'],
        actionText: 'Explorar GitHub',
        openAria: 'Abrir Perfil y Repositorios de GitHub',
      },
    },
    connect: {
      eyebrow: 'Contacto y Consultas',
      description:
        'Disponible para investigación macro cuantitativa, entrenamiento deportivo y consultorías de desarrollo web.',
      connectLinkedIn: 'Conectar en LinkedIn',
      viewGitHub: 'Ver GitHub',
    },
    footer: {
      brand: 'Gabriel Vasquez · Obras Seleccionadas',
      copyright: '© 2026 Gabriel Vasquez. Todos los derechos reservados.',
      audioNoticeLabel: 'Aviso de Audio:',
      audioNoticePrefix:
        'Toda la música incluida en el reproductor opcional pertenece exclusivamente a sus respectivos artistas, compositores y sellos discográficos. Las pistas se reproducen únicamente para disfrute personal y no comercial mientras navegas—no se reclama propiedad, monetización ni distribución. Los titulares de derechos pueden escribir vía',
      audioNoticeSuffix: 'para su retiro inmediato.',
    },
    music: {
      launcherLabel: 'Música',
      launcherAria: 'Abrir reproductor de música del portafolio',
      minimizeAria: 'Minimizar reproductor de música',
      playerAria: 'Reproductor de Música',
      soundtrack: 'Banda Sonora',
      trackCount: '08 Pistas',
      playing: 'Sonando',
      muteAria: 'Silenciar audio',
      unmuteAria: 'Activar audio',
      volumeAria: 'Volumen',
      drawerNoticePrefix:
        'Todos los derechos pertenecen a sus respectivos artistas y sellos. Uso personal y no comercial—sin fines de distribución.',
      removalRequest: 'Solicitar retiro',
      seekTitle: 'Adelantar pista',
      prevAria: 'Pista anterior',
      playAria: 'Reproducir',
      pauseAria: 'Pausar',
      nextAria: 'Siguiente pista',
      expandAria: 'Expandir lista',
      collapseAria: 'Contraer lista',
      featuredTrack: 'Pista Destacada',
    },
  },
};
