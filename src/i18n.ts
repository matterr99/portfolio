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
  projects: Record<'tennis' | 'kairos' | 'webdev' | 'expenseAtlas', ProjectTranslation>;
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
      disciplines: '04 Featured Projects',
      edition: '2026 Edition',
    },
    projectsSectionAria: 'Featured Projects',
    projects: {
      tennis: {
        tag: 'Athletic Science',
        status: 'Live Module',
        title: 'Tennis Portfolio',
        subtitle: 'Player Development & Biomechanics',
        description:
          'Player development methodologies, kinetic chain efficiency diagnostics, and modern tennis training insights.',
        highlights: ['Biomechanics', 'Kinetic Chain', 'Match Analytics'],
        actionText: 'Open Tennis Portfolio',
        openAria: 'Open Tennis Portfolio',
      },
      kairos: {
        tag: 'Macro Intelligence',
        status: 'In Progress',
        title: 'Kairos Global Research',
        subtitle: 'Cross-Asset Macro Terminal',
        description:
          'Cross-asset macro research terminal tracking global liquidity conditions, sovereign yield curves, and central bank balance sheets.',
        highlights: ['Global Liquidity', 'Yield Curves', 'FX Regimes'],
        actionText: 'Access Kairos Terminal',
        openAria: 'Open Kairos Global Research',
      },
      webdev: {
        tag: 'Web Engineering',
        status: 'Active Repos',
        title: 'Web Development',
        subtitle: 'UI/UX & Systems Architecture',
        description:
          'Showcase of clean UI/UX architectures, performant reactive state paradigms, custom scripts, and modern web applications.',
        highlights: ['React & TypeScript', 'Design Systems', 'Performance'],
        actionText: 'Explore Repositories',
        openAria: 'Open Web Development Repositories',
      },
      expenseAtlas: {
        tag: 'FinTech & Telemetry',
        status: 'Live App',
        title: 'Expense Atlas',
        subtitle: 'Multi-Currency, Crypto & Travel',
        description:
          'Client-side personal finance telemetry tracking multi-currency expenses, BCV vs. parallel FX rates, bank & crypto wallets, travel budgets, and receipt OCR.',
        highlights: ['Multi-Currency FX', 'Crypto Wallets', '100% Client-Side'],
        actionText: 'Open Expense Atlas',
        openAria: 'Open Expense Atlas',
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
      disciplines: '04 Proyectos Destacados',
      edition: 'Edición 2026',
    },
    projectsSectionAria: 'Proyectos Destacados',
    projects: {
      tennis: {
        tag: 'Ciencia Deportiva',
        status: 'Módulo Activo',
        title: 'Portafolio de Tenis',
        subtitle: 'Desarrollo del Jugador y Biomecánica',
        description:
          'Metodologías de desarrollo del jugador, diagnósticos de eficiencia de la cadena cinética y análisis moderno de entrenamiento de tenis.',
        highlights: ['Biomecánica', 'Cadena Cinética', 'Análisis de Partidos'],
        actionText: 'Abrir Portafolio de Tenis',
        openAria: 'Abrir Portafolio de Tenis',
      },
      kairos: {
        tag: 'Inteligencia Macro',
        status: 'En Desarrollo',
        title: 'Kairos Global Research',
        subtitle: 'Terminal Macro Multi-Activo',
        description:
          'Terminal de investigación macro multi-activo que monitorea liquidez global, curvas de rendimiento soberano y balances de bancos centrales.',
        highlights: ['Liquidez Global', 'Curvas de Rendimiento', 'Regímenes FX'],
        actionText: 'Acceder a Kairos Terminal',
        openAria: 'Abrir Kairos Global Research',
      },
      webdev: {
        tag: 'Ingeniería Web',
        status: 'Repos Activos',
        title: 'Desarrollo Web',
        subtitle: 'UI/UX y Arquitectura de Sistemas',
        description:
          'Muestra de arquitecturas UI/UX limpias, paradigmas de estado reactivo de alto rendimiento, scripts personalizados y aplicaciones web modernas.',
        highlights: ['React y TypeScript', 'Sistemas de Diseño', 'Rendimiento'],
        actionText: 'Explorar Repositorios',
        openAria: 'Abrir Repositorios de Desarrollo Web',
      },
      expenseAtlas: {
        tag: 'FinTech y Telemetría',
        status: 'App Activa',
        title: 'Expense Atlas',
        subtitle: 'Multi-Moneda, Cripto y Viajes',
        description:
          'Telemetría financiera 100% en el navegador para gastos multi-moneda, tasas BCV vs. paralelo, billeteras bancarias y cripto, presupuestos de viaje y escáner OCR.',
        highlights: ['FX Multi-Moneda', 'Billeteras Cripto', '100% Privado'],
        actionText: 'Abrir Expense Atlas',
        openAria: 'Abrir Expense Atlas',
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
