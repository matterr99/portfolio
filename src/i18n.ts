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
      badge: 'Portfolio',
      title: 'Projects & Work',
      description:
        'A collection of websites, web apps, and tools I have built across B2B commerce, personal finance, macro research, and tennis coaching.',
      disciplines: '06 Projects',
      edition: '2026 Edition',
    },
    projectsSectionAria: 'Featured Projects',
    projects: {
      nexus: {
        tag: 'B2B Supply · US',
        status: 'Live Site',
        title: 'Nexus Strategic Group LLC',
        subtitle: 'Commercial Product Sourcing & B2B Supply',
        description:
          'Website for a US-registered Utah LLC that helps businesses, contractors, and retailers source industrial, technical, and everyday business products.',
        highlights: ['Utah LLC', 'Quote-Based B2B', 'Multi-Category Supply'],
        actionText: 'Visit Nexus Strategic',
        openAria: 'Open Nexus Strategic Group LLC website',
      },
      disyuroca: {
        tag: 'Industrial Chemicals',
        status: 'Live Site',
        title: 'DISYUROCA C.A.',
        subtitle: 'Industrial Chemical Solutions Since 2010',
        description:
          'Website and product catalog for a Venezuelan industrial chemical company with 45+ maintenance formulas across 8 product lines.',
        highlights: ['45+ Formulas', '8 Product Lines', '20L · 60L · 208L'],
        actionText: 'Visit DISYUROCA C.A.',
        openAria: 'Open DISYUROCA C.A. website',
      },
      tennis: {
        tag: 'Tennis & Coaching',
        status: 'Live Site',
        title: 'Tennis Performance & Coaching Suite',
        subtitle: 'Player Development & Biomechanics',
        description:
          'Training guides, biomechanics breakdowns, and practical match analysis built around modern tennis coaching.',
        highlights: ['Biomechanics', 'Stroke Mechanics', 'Match Analysis'],
        actionText: 'Open Tennis Suite',
        openAria: 'Open Tennis Performance & Coaching Suite',
      },
      kairos: {
        tag: 'Macro Research',
        status: 'In Progress',
        title: 'Kairos Macro Trading Hub',
        subtitle: 'Cross-Asset Macro Dashboard',
        description:
          'Macro research dashboard for tracking global liquidity, sovereign yield curves, and central bank balance sheets.',
        highlights: ['Global Liquidity', 'Yield Curves', 'FX Trends'],
        actionText: 'Access Kairos Hub',
        openAria: 'Open Kairos Macro Trading Hub',
      },
      expenseAtlas: {
        tag: 'Personal Finance',
        status: 'Live App',
        title: 'Expense Atlas',
        subtitle: 'Multi-Currency Finance & Receipt OCR',
        description:
          'Browser-based expense tracker for multi-currency spending, BCV vs. parallel FX rates, bank and crypto wallets, travel budgets, and receipt scanning.',
        highlights: ['Multi-Currency FX', 'Crypto Wallets', 'Receipt OCR'],
        actionText: 'Open Expense Atlas',
        openAria: 'Open Expense Atlas',
      },
      webdev: {
        tag: 'Code & Projects',
        status: 'Active Profile',
        title: 'GitHub Profile & Pages',
        subtitle: 'Web Apps & Open Repositories',
        description:
          'Public code repositories, live GitHub Pages sites, clean web interfaces, and custom scripts and tools.',
        highlights: ['React & TypeScript', 'GitHub Pages', 'Web Apps'],
        actionText: 'Explore GitHub',
        openAria: 'Open GitHub Profile and Repositories',
      },
    },
    connect: {
      eyebrow: 'Get in Touch',
      description:
        'Open to projects and conversations around web development, macro research, and tennis coaching.',
      connectLinkedIn: 'Connect on LinkedIn',
      viewGitHub: 'View GitHub',
    },
    footer: {
      brand: 'Gabriel Vasquez · Portfolio',
      copyright: '© 2026 Gabriel Vasquez. All Rights Reserved.',
      audioNoticeLabel: 'Audio Notice:',
      audioNoticePrefix:
        'All songs in the optional music player belong to their respective artists and labels. They are included only for personal, non-commercial listening while browsing. Rights holders can reach out via',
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
        'All songs belong to their respective artists & labels. Personal, non-commercial listening only.',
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
      badge: 'Portafolio',
      title: 'Proyectos y Trabajo',
      description:
        'Una colección de sitios web, apps y herramientas que he creado en comercio B2B, finanzas personales, análisis macro y entrenamiento de tenis.',
      disciplines: '06 Proyectos',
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
          'Sitio web para una LLC registrada en EE.UU. que ayuda a empresas, contratistas y comercios a conseguir productos industriales, técnicos y de uso diario para negocios.',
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
          'Sitio web y catálogo de productos para una empresa venezolana de químicos industriales con más de 45 fórmulas en 8 líneas de mantenimiento.',
        highlights: ['45+ Fórmulas', '8 Líneas', '20L · 60L · 208L'],
        actionText: 'Visitar DISYUROCA C.A.',
        openAria: 'Abrir sitio de DISYUROCA C.A.',
      },
      tennis: {
        tag: 'Tenis y Entrenamiento',
        status: 'Sitio Activo',
        title: 'Tennis Performance & Coaching Suite',
        subtitle: 'Desarrollo del Jugador y Biomecánica',
        description:
          'Guías de entrenamiento, análisis de biomecánica y estudio práctico de partidos enfocados en el tenis moderno.',
        highlights: ['Biomecánica', 'Técnica', 'Análisis de Partidos'],
        actionText: 'Abrir Suite de Tenis',
        openAria: 'Abrir Tennis Performance & Coaching Suite',
      },
      kairos: {
        tag: 'Análisis Macro',
        status: 'En Desarrollo',
        title: 'Kairos Macro Trading Hub',
        subtitle: 'Panel Macro Multi-Activo',
        description:
          'Panel de análisis macro para seguir liquidez global, curvas de rendimiento soberano y balances de bancos centrales.',
        highlights: ['Liquidez Global', 'Curvas de Rendimiento', 'Tendencias FX'],
        actionText: 'Acceder a Kairos Hub',
        openAria: 'Abrir Kairos Macro Trading Hub',
      },
      expenseAtlas: {
        tag: 'Finanzas Personales',
        status: 'App Activa',
        title: 'Expense Atlas',
        subtitle: 'Finanzas Multi-Moneda y Escáner OCR',
        description:
          'App de gastos 100% en el navegador para llevar finanzas multi-moneda, tasas BCV vs. paralelo, cuentas y cripto, presupuestos de viaje y recibos con OCR.',
        highlights: ['FX Multi-Moneda', 'Billeteras Cripto', 'Escáner OCR'],
        actionText: 'Abrir Expense Atlas',
        openAria: 'Abrir Expense Atlas',
      },
      webdev: {
        tag: 'Código y Proyectos',
        status: 'Perfil Activo',
        title: 'Perfil y Páginas de GitHub',
        subtitle: 'Apps Web y Repositorios',
        description:
          'Repositorios públicos, sitios publicados en GitHub Pages, interfaces limpias, scripts y herramientas web.',
        highlights: ['React y TypeScript', 'GitHub Pages', 'Apps Web'],
        actionText: 'Explorar GitHub',
        openAria: 'Abrir Perfil y Repositorios de GitHub',
      },
    },
    connect: {
      eyebrow: 'Contacto',
      description:
        'Disponible para proyectos y consultas de desarrollo web, análisis macro y entrenamiento de tenis.',
      connectLinkedIn: 'Conectar en LinkedIn',
      viewGitHub: 'Ver GitHub',
    },
    footer: {
      brand: 'Gabriel Vasquez · Portafolio',
      copyright: '© 2026 Gabriel Vasquez. Todos los derechos reservados.',
      audioNoticeLabel: 'Aviso de Audio:',
      audioNoticePrefix:
        'Todas las canciones del reproductor opcional pertenecen a sus respectivos artistas y sellos. Se incluyen solo para escuchar de forma personal y no comercial mientras navegas. Si eres titular de derechos, puedes escribir vía',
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
        'Todas las canciones pertenecen a sus respectivos artistas y sellos. Solo uso personal y no comercial.',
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
