export type LanguageVersion = 'en' | 'de' | 'ar';
export type NavSection = 'home' | 'contact' | 'about';
export type NavTarget = NavSection | 'projects';
export type ChannelId = 'email' | 'linkedin' | 'hackerrank' | 'github';
export type LanguageId = 'java' | 'python' | 'c';
export type ProjectTabId = 'overview' | 'keying' | 'particles' | 'scroll';

export interface ProjectHighlight {
  label: string;
  detail: string;
}

export interface ProjectTab {
  id: ProjectTabId;
  label: string;
  headline: string;
  highlights: ProjectHighlight[];
}

export interface StackPillar {
  acronym: string;
  fullForm: string;
  summary: string;
}

export interface LocaleContent {
  dir: 'ltr' | 'rtl';
  langName: string;
  themeLabels: {
    toLight: string;
    toDark: string;
  };
  loader: {
    subtitle: string;
    ready: string;
    skip: string;
  };
  nav: Record<NavTarget, string>;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    resume: string;
    downloadResume: string;
    downloaded: string;
    featuredProject: string;
  };
  coreStack: {
    eyebrow: string;
    heading: string;
    pillars: StackPillar[];
    languageCategory: string;
    starUnit: string;
    solvedLabel: string;
  };
  featuredProject: {
    title: string;
    category: string;
    discipline: string;
    stackSummary: string;
    description: string;
    specs: {
      uiLabel: string;
      uiValue: string;
      pipelineLabel: string;
      pipelineValue: string;
      interactionLabel: string;
      interactionValue: string;
      loaderLabel: string;
      loaderValue: string;
      cursorLabel: string;
      cursorValue: string;
      exportLabel: string;
      exportValue: string;
    };
    expandAllLabel: string;
    tabbedViewLabel: string;
    tabs: ProjectTab[];
    backToTop: string;
    openResume: string;
    githubProfile: string;
  };
  secondaryProject: {
    title: string;
    category: string;
    discipline: string;
    stackSummary: string;
    description: string;
    specs: {
      filesLabel: string;
      filesValue: string;
      layoutLabel: string;
      layoutValue: string;
      focusLabel: string;
      focusValue: string;
    };
    highlightsHeading: string;
    highlights: ProjectHighlight[];
    viewRepository: string;
    hackerRankProfile: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    copy: string;
    copied: string;
    open: string;
    compose: string;
    openEmailApp: string;
    copyDraft: string;
    draftCopied: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    missingFieldsError: string;
    invalidEmailError: string;
    readyTitle: string;
    readyBodyPrefix: string;
    readyBodySuffix: string;
    sendAnother: string;
    channelLabels: Record<ChannelId, string>;
    channelDescriptions: Record<ChannelId, string>;
  };
  about: {
    heading: string;
    bioPrefix: string;
    bioRole: string;
    bioSuffix: string;
    roleTargetLabel: string;
    roleTargetValue: string;
    educationLabel: string;
    educationValue: string;
    availabilityLabel: string;
    availabilityValue: string;
    languagesAndToolsLabel: string;
    hackerRankLabel: string;
    starLabel: string;
    ptsLabel: string;
    solvedLabel: string;
    creationNote: string;
    viewFeaturedProject: string;
    openResume: string;
  };
  footer: {
    role: string;
    top: string;
    projects: string;
    contact: string;
    about: string;
    resume: string;
  };
  resumeModal: {
    title: string;
    closeAria: string;
    summaryHeading: string;
    summarySuffix: string;
    toolkitHeading: string;
    additionalToolsPrefix: string;
    hackerRankHeading: string;
    projectsHeading: string;
    linksHeading: string;
    savePdf: string;
    downloadButton: string;
    downloaded: string;
  };
}

export const LOCALES: Record<LanguageVersion, LocaleContent> = {
  en: {
    dir: 'ltr',
    langName: 'English',
    themeLabels: {
      toLight: 'White',
      toDark: 'Dark',
    },
    loader: {
      subtitle: 'Loading portfolio',
      ready: 'Ready',
      skip: 'Skip',
    },
    nav: {
      home: 'Home',
      projects: 'Projects',
      contact: 'Contact Me',
      about: 'About Me',
    },
    hero: {
      eyebrow: 'I AM',
      title: 'Frontend Developer',
      lead: 'Crafting responsive, user-friendly, and interactive web experiences with clean HTML, CSS, JavaScript, and modern frontend technologies.',
      resume: 'Resume',
      downloadResume: 'Download Resume',
      downloaded: 'Downloaded',
      featuredProject: 'Featured Project',
    },
    coreStack: {
      eyebrow: 'Core Stack',
      heading: 'HTML, CSS & JavaScript',
      pillars: [
        {
          acronym: 'HTML',
          fullForm: 'HyperText Markup Language',
          summary:
            'Semantic document structure, accessible landmarks, and clean DOM hierarchy.',
        },
        {
          acronym: 'CSS',
          fullForm: 'Cascading Style Sheets',
          summary:
            'Responsive layouts, liquid-glass depth, custom silhouette masking, and fluid motion.',
        },
        {
          acronym: 'JS',
          fullForm: 'JavaScript',
          summary:
            'Scroll-linked tape kinematics, interactive state logic, and dynamic browser behavior.',
        },
      ],
      languageCategory: 'Language Proficiency',
      starUnit: '★',
      solvedLabel: 'solved',
    },
    featuredProject: {
      title: 'HARÉIS Interactive Developer Portfolio',
      category: 'Featured Project',
      discipline: 'Frontend Web Application',
      stackSummary:
        'HTML · CSS · JavaScript · React · TypeScript · Tailwind CSS',
      description:
        'This entire portfolio website is created using only Google AI Studio. It opens with a luminous cyan-to-magenta video entry sequence and unfolds into a dual Dark and White theme architecture featuring client-side portrait matte keying, a cursor-reactive crystal particle field, scroll-linked HTML/CSS/JavaScript ribbons, frosted-glass navigation, EN/DE/AR localization, an interactive white resume sheet, and a validated contact hub.',
      specs: {
        uiLabel: 'Created With',
        uiValue: 'Only Google AI Studio',
        pipelineLabel: 'Image & Field',
        pipelineValue: 'Zero-Halo Keying & Crystals',
        interactionLabel: 'Themes & Languages',
        interactionValue: 'Dark/White · EN/DE/AR',
        loaderLabel: 'Entry Sequence',
        loaderValue: 'Video Bloom Portal',
        cursorLabel: 'Cursor Physics',
        cursorValue: 'Swirl, Sheen & Parallax',
        exportLabel: 'Resume Export',
        exportValue: 'Offline HTML & Print PDF',
      },
      expandAllLabel: 'Expand All Details',
      tabbedViewLabel: 'Tabbed View',
      tabs: [
        {
          id: 'overview',
          label: 'Overview',
          headline: 'Built entirely using only Google AI Studio',
          highlights: [
            {
              label: 'Created Only with Google AI Studio',
              detail:
                'Every part of this entire portfolio website—including layout, video entry portal, dual Dark/White themes, EN/DE/AR localization, cursor-reactive Canvas 2D particles, client-side portrait keying, and resume export—was created using only Google AI Studio.',
            },
            {
              label: 'Luminous Entry Portal & Navigation',
              detail:
                'Full-screen cyan-and-magenta beam entry sequence synchronized with a progress indicator, transitioning into a fixed liquid-glass header with HARÉIS branding, Dark/White switching, and EN/DE/AR localization.',
            },
            {
              label: 'Resume Experience & Accessibility',
              detail:
                'Crisp white resume modal with one-click offline HTML download, formatted PDF printing, full keyboard focus rings, and prefers-reduced-motion fallbacks.',
            },
          ],
        },
        {
          id: 'keying',
          label: 'Portrait Keying',
          headline: 'Client-side white-background removal without halos',
          highlights: [
            {
              label: 'Border-Seeded Flood Fill',
              detail:
                'Runs an O(N) Breadth-First Search across pixel luminance and chroma to isolate exterior white while preserving enclosed highlights like collar and eyes.',
            },
            {
              label: '6-Ring Edge Decontamination',
              detail:
                'Erodes the 1px outer fringe and samples a 9×9 interior neighborhood across transition rings 2–5 to remove white JPEG compression halos.',
            },
            {
              label: 'Feathered Compositing',
              detail:
                'Outputs a transparent PNG Blob URL blended seamlessly onto both dark and white canvases with a bottom CSS fade mask and subtle cursor counter-parallax.',
            },
          ],
        },
        {
          id: 'particles',
          label: 'Particle Field',
          headline: 'Cursor-reactive high-DPI crystal Canvas 2D field',
          highlights: [
            {
              label: 'Adaptive Density Scaling',
              detail:
                'Computes 115 to 245 depth-layered crystal yellow, red, green, and white/ice-blue particles proportional to viewport area at up to 2× device pixel ratio.',
            },
            {
              label: 'Cursor Swirl, Sparkle & Sheen',
              detail:
                'Tracks pointer velocity to apply radial repulsion, tangential swirl, and proximity brightness boosts to nearby crystals while illuminating hovered glass cards.',
            },
            {
              label: 'Scroll Parallax & Dual Palette',
              detail:
                'Interpolates scroll depth continuously and switches crystal core and aura palettes automatically between Dark and White themes.',
            },
          ],
        },
        {
          id: 'scroll',
          label: 'Scroll & Stack',
          headline: 'Compositor-only scroll kinematics & contact channels',
          highlights: [
            {
              label: 'Kinetic Tape Transition',
              detail:
                'Uses requestAnimationFrame scroll progress variables to scrub dual angled glass ribbons in opposite directions with HTML, CSS, and JavaScript.',
            },
            {
              label: 'Core Stack Showcase',
              detail:
                'Spells out HyperText Markup Language, Cascading Style Sheets, and JavaScript alongside Java, Python, and C emblems backed by HackerRank proficiency stats.',
            },
            {
              label: 'Multi-Channel Contact',
              detail:
                'Validated inquiry form alongside instant copy-to-clipboard actions for Email, LinkedIn, HackerRank, and GitHub.',
            },
          ],
        },
      ],
      backToTop: 'Back to Top',
      openResume: 'Open Resume',
      githubProfile: 'GitHub Profile',
    },
    secondaryProject: {
      title: 'Perfume Brand Webpage',
      category: 'GitHub Project',
      discipline: 'Brand Landing Page',
      stackSummary: 'HTML (index.html) · CSS (style.css) · Product Visuals',
      description:
        'Editorial fragrance showcase webpage built from scratch with semantic HTML and custom CSS. Designed to highlight signature scent bottles with balanced whitespace, refined typography, and responsive section composition tailored to luxury product presentation.',
      specs: {
        filesLabel: 'Source Files',
        filesValue: 'index.html & style.css',
        layoutLabel: 'Architecture',
        layoutValue: 'Responsive Brand Grid',
        focusLabel: 'Design Focus',
        focusValue: 'Editorial Fragrance UI',
      },
      highlightsHeading: 'Implementation Breakdown',
      highlights: [
        {
          label: 'Semantic Markup Structure',
          detail:
            'Organized hero, brand story, product showcase, and footer sections in clean, readable HTML without heavy framework overhead.',
        },
        {
          label: 'Custom CSS Visual Direction',
          detail:
            'Styled typography hierarchy, spacing rhythm, hover transitions, and visual framing in a dedicated stylesheet for crisp product storytelling.',
        },
        {
          label: 'Curated Fragrance Showcase',
          detail:
            'Pairs high-contrast product imagery with concise editorial copy and responsive breakpoints so bottle visuals stay sharp across mobile and desktop screens.',
        },
      ],
      viewRepository: 'View Repository',
      hackerRankProfile: 'HackerRank Profile',
    },
    contact: {
      eyebrow: 'Get in touch',
      heading: 'Contact Me',
      subtitle:
        'Connect directly via email or social profiles, copy handles in one click, or prepare a message below.',
      copy: 'Copy',
      copied: 'Copied',
      open: 'Open',
      compose: 'Compose',
      openEmailApp: 'Open in Email App',
      copyDraft: 'Copy Draft',
      draftCopied: 'Draft Copied',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Write a brief message...',
      sendButton: 'Send Message',
      missingFieldsError: 'Please fill in your name, email, and message.',
      invalidEmailError: 'Please enter a valid email address.',
      readyTitle: 'Message ready',
      readyBodyPrefix: 'Thanks,',
      readyBodySuffix:
        'You can open this message directly in your email client or copy the draft.',
      sendAnother: 'Send another message',
      channelLabels: {
        email: 'Email',
        linkedin: 'LinkedIn',
        hackerrank: 'HackerRank',
        github: 'GitHub',
      },
      channelDescriptions: {
        email: 'Direct inbox for collaborations & inquiries',
        linkedin: 'Professional profile & career updates',
        hackerrank: 'Java, Python & C coding badges',
        github: 'Repositories & frontend source code',
      },
    },
    about: {
      heading: 'About Me',
      bioPrefix: 'I’m a passionate',
      bioRole: 'Frontend Developer',
      bioSuffix:
        'focused on building responsive, user-friendly, and visually appealing web experiences. I work with HTML, CSS, JavaScript, and modern frontend technologies to turn creative ideas into clean, functional, and interactive websites.',
      roleTargetLabel: 'Role Target',
      roleTargetValue: 'Forward Deployed Engineer',
      educationLabel: 'Education',
      educationValue: 'Velammal College of Engineering & Technology',
      availabilityLabel: 'Availability',
      availabilityValue: 'Open to Collaborate',
      languagesAndToolsLabel: 'Languages & Tools',
      hackerRankLabel: 'HackerRank Proficiency',
      starLabel: 'Star',
      ptsLabel: 'pts',
      solvedLabel: 'solved',
      creationNote:
        'This entire portfolio website is created using only Google AI Studio.',
      viewFeaturedProject: 'View Featured Project',
      openResume: 'Open Resume',
    },
    footer: {
      role: 'HARÉIS · Created using only Google AI Studio',
      top: 'Top',
      projects: 'Projects',
      contact: 'Contact',
      about: 'About',
      resume: 'Resume',
    },
    resumeModal: {
      title: 'Frontend Developer — Resume',
      closeAria: 'Close resume',
      summaryHeading: 'Summary',
      summarySuffix:
        'and aspiring Forward Deployed Engineer (FDE) focused on building responsive, user-friendly, and visually appealing web experiences. I work with HTML, CSS, JavaScript, and modern frontend technologies to turn creative ideas into clean, functional, and interactive websites.',
      toolkitHeading: 'Core Technologies & Toolkit',
      additionalToolsPrefix: 'Additional Languages & Tools:',
      hackerRankHeading: 'HackerRank Language Proficiency',
      projectsHeading: 'Projects',
      linksHeading: 'Links & Contact',
      savePdf: 'Save as PDF',
      downloadButton: 'Download Resume',
      downloaded: 'Downloaded',
    },
  },
  de: {
    dir: 'ltr',
    langName: 'Deutsch',
    themeLabels: {
      toLight: 'Hell',
      toDark: 'Dunkel',
    },
    loader: {
      subtitle: 'Portfolio wird geladen',
      ready: 'Bereit',
      skip: 'Überspringen',
    },
    nav: {
      home: 'Start',
      projects: 'Projekte',
      contact: 'Kontakt',
      about: 'Über mich',
    },
    hero: {
      eyebrow: 'ICH BIN',
      title: 'Frontend-Entwickler',
      lead: 'Entwicklung responsiver, benutzerfreundlicher und interaktiver Web-Erlebnisse mit sauberem HTML, CSS, JavaScript und modernen Frontend-Technologien.',
      resume: 'Lebenslauf',
      downloadResume: 'Lebenslauf laden',
      downloaded: 'Geladen',
      featuredProject: 'Projekt ansehen',
    },
    coreStack: {
      eyebrow: 'Kern-Technologien',
      heading: 'HTML, CSS & JavaScript',
      pillars: [
        {
          acronym: 'HTML',
          fullForm: 'HyperText Markup Language',
          summary:
            'Semantische Dokumentstruktur, barrierefreie Orientierungspunkte und eine klare DOM-Hierarchie.',
        },
        {
          acronym: 'CSS',
          fullForm: 'Cascading Style Sheets',
          summary:
            'Responsive Layouts, Liquid-Glass-Tiefe, präzise Silhouetten-Maskierung und flüssige Bewegung.',
        },
        {
          acronym: 'JS',
          fullForm: 'JavaScript',
          summary:
            'Scroll-gekoppelte Band-Kinematik, interaktive Zustandslogik und dynamisches Browser-Verhalten.',
        },
      ],
      languageCategory: 'Sprachkompetenz',
      starUnit: '★',
      solvedLabel: 'gelöst',
    },
    featuredProject: {
      title: 'HARÉIS Interaktives Entwickler-Portfolio',
      category: 'Ausgewähltes Projekt',
      discipline: 'Frontend-Webanwendung',
      stackSummary:
        'HTML · CSS · JavaScript · React · TypeScript · Tailwind CSS',
      description:
        'Diese gesamte Portfolio-Website wurde ausschließlich mit Google AI Studio erstellt. Sie startet mit einer leuchtenden Cyan-Magenta-Video-Einführung und entfaltet ein Entwickler-Portfolio mit Dunkel- und Weiß-Theme, clientseitiger Porträt-Freistellung, mausreaktivem Kristallpartikel-Feld, scroll-gekoppelten HTML/CSS/JavaScript-Bändern, Glas-Navigation, EN/DE/AR-Lokalisierung, druckbarem Lebenslauf und validiertem Kontaktbereich.',
      specs: {
        uiLabel: 'Erstellt mit',
        uiValue: 'Nur Google AI Studio',
        pipelineLabel: 'Bild & Partikel',
        pipelineValue: 'Halofreie Freistellung & Kristalle',
        interactionLabel: 'Themes & Sprachen',
        interactionValue: 'Dunkel/Weiß · EN/DE/AR',
        loaderLabel: 'Einstieg',
        loaderValue: 'Video-Lichtportal',
        cursorLabel: 'Cursor-Physik',
        cursorValue: 'Wirbel, Glanz & Parallaxe',
        exportLabel: 'Lebenslauf-Export',
        exportValue: 'Offline-HTML & Druck-PDF',
      },
      expandAllLabel: 'Alle Details anzeigen',
      tabbedViewLabel: 'Tab-Ansicht',
      tabs: [
        {
          id: 'overview',
          label: 'Überblick',
          headline: 'Vollständig und ausschließlich mit Google AI Studio erstellt',
          highlights: [
            {
              label: 'Nur mit Google AI Studio erstellt',
              detail:
                'Diese gesamte Portfolio-Website – vom Video-Intro über das Dunkel-/Weiß-Theme und die EN/DE/AR-Lokalisierung bis zu den mausreaktiven Kristallpartikeln, der Porträt-Freistellung und dem Lebenslauf-Export – wurde ausschließlich mit Google AI Studio erstellt.',
            },
            {
              label: 'Video-Intro, Navigation & Sprachen',
              detail:
                'Vollbild-Lichtstrahl-Sequenz beim Laden, gefolgt von einer fixierten Liquid-Glass-Kopfzeile mit HARÉIS-Wortmarke, Dunkel/Weiß-Theme und EN/DE/AR-Wechsel.',
            },
            {
              label: 'Lebenslauf & Barrierefreiheit',
              detail:
                'Klares weißes Lebenslauf-Modal mit HTML-Download, PDF-Drucklayout, Fokusringen und Unterstützung für prefers-reduced-motion.',
            },
          ],
        },
        {
          id: 'keying',
          label: 'Freistellung',
          headline: 'Clientseitige Weiß-Hintergrundentfernung ohne Ränder',
          highlights: [
            {
              label: 'Randbasierte Flood-Fill-Suche',
              detail:
                'Führt eine O(N)-Breitensuche über Helligkeit und Sättigung aus, um den äußeren weißen Hintergrund sauber vom Motiv zu trennen.',
            },
            {
              label: '6-Ring-Kantenbereinigung',
              detail:
                'Erodiert den äußeren 1px-Saum und berechnet über 9×9-Innenpixel saubere Übergänge ohne weiße JPEG-Halos.',
            },
            {
              label: 'Weicher Übergang & Parallaxe',
              detail:
                'Erzeugt eine transparente PNG-Blob-URL mit CSS-Verlaufsmaske und sanfter Gegen-Parallaxe bei Mausbewegung.',
            },
          ],
        },
        {
          id: 'particles',
          label: 'Partikelfeld',
          headline: 'Mausreaktives High-DPI Kristallfeld in Gelb, Rot, Grün & Weiß',
          highlights: [
            {
              label: 'Adaptive Skalierung',
              detail:
                'Berechnet je nach Bildschirmfläche 115 bis 245 tiefengestaffelte Partikel bis zu 2× Pixeldichte.',
            },
            {
              label: 'Cursor-Wirbel & Lichtreflex',
              detail:
                'Reagiert in Echtzeit auf den Mauszeiger mit sanfter Abstoßung, Wirbelbewegung und Leuchtverstärkung sowie Lichtglanz auf Glaskarten.',
            },
            {
              label: 'Scroll-Parallaxe & Farbpaletten',
              detail:
                'Interpoliert die Scroll-Tiefe flüssig und passt Partikelfarben automatisch an Dunkel- und Weiß-Theme an.',
            },
          ],
        },
        {
          id: 'scroll',
          label: 'Scroll & Stack',
          headline: 'Compositor-optimierte Scroll-Animationen & Kontakt',
          highlights: [
            {
              label: 'Kinetischer Band-Übergang',
              detail:
                'Steuert gegenläufige Glasbänder mit HTML, CSS und JavaScript ruckelfrei per requestAnimationFrame.',
            },
            {
              label: 'Technologie-Übersicht',
              detail:
                'Präsentiert HyperText Markup Language, Cascading Style Sheets und JavaScript neben Java-, Python- und C-Symbolen samt HackerRank-Werten.',
            },
            {
              label: 'Direkte Kontaktkanäle',
              detail:
                'Validiertes Formular sowie Ein-Klick-Kopieren für E-Mail, LinkedIn, HackerRank und GitHub.',
            },
          ],
        },
      ],
      backToTop: 'Nach oben',
      openResume: 'Lebenslauf öffnen',
      githubProfile: 'GitHub-Profil',
    },
    secondaryProject: {
      title: 'Perfume Brand Webpage',
      category: 'GitHub-Projekt',
      discipline: 'Marken-Landingpage',
      stackSummary: 'HTML (index.html) · CSS (style.css) · Produktbilder',
      description:
        'Redaktionelle Parfüm-Präsentationsseite mit sauberem semantischem HTML und individuellem CSS. Entwickelt zur stilvollen Darstellung von Duftflakons mit ausgewogenem Weißraum, klarer Typografie und responsivem Markenlayout.',
      specs: {
        filesLabel: 'Quelldateien',
        filesValue: 'index.html & style.css',
        layoutLabel: 'Aufbau',
        layoutValue: 'Responsives Markenraster',
        focusLabel: 'Fokus',
        focusValue: 'Luxus-Duft-UI',
      },
      highlightsHeading: 'Technische Umsetzung',
      highlights: [
        {
          label: 'Semantische HTML-Struktur',
          detail:
            'Klare Gliederung von Hero-, Markenstory-, Produkt- und Footer-Bereichen in reinem HTML ohne Framework-Ballast.',
        },
        {
          label: 'Individuelles CSS-Design',
          detail:
            'Abgestimmte Typografie-Hierarchie, Abstände, Hover-Übergänge und visuelle Rahmen in einem eigenen Stylesheet.',
        },
        {
          label: 'Kuratiertes Produkt-Showcase',
          detail:
            'Kombiniert kontrastreiche Produktfotografie mit prägnanten Texten und responsiven Breakpoints für Desktop und Mobilgeräte.',
        },
      ],
      viewRepository: 'Repository öffnen',
      hackerRankProfile: 'HackerRank-Profil',
    },
    contact: {
      eyebrow: 'Kontakt aufnehmen',
      heading: 'Kontakt',
      subtitle:
        'Schreiben Sie mir direkt per E-Mail, besuchen Sie meine Profile oder kopieren Sie Kontakte mit einem Klick.',
      copy: 'Kopieren',
      copied: 'Kopiert',
      open: 'Öffnen',
      compose: 'Schreiben',
      openEmailApp: 'In E-Mail-App öffnen',
      copyDraft: 'Entwurf kopieren',
      draftCopied: 'Entwurf kopiert',
      nameLabel: 'Name',
      namePlaceholder: 'Ihr Name',
      emailLabel: 'E-Mail',
      emailPlaceholder: 'sie@beispiel.de',
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Schreiben Sie eine kurze Nachricht...',
      sendButton: 'Nachricht senden',
      missingFieldsError:
        'Bitte füllen Sie Name, E-Mail-Adresse und Nachricht aus.',
      invalidEmailError: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      readyTitle: 'Nachricht bereit',
      readyBodyPrefix: 'Vielen Dank,',
      readyBodySuffix:
        'Sie können diese Nachricht direkt in Ihrer E-Mail-App öffnen oder den Entwurf kopieren.',
      sendAnother: 'Weitere Nachricht senden',
      channelLabels: {
        email: 'E-Mail',
        linkedin: 'LinkedIn',
        hackerrank: 'HackerRank',
        github: 'GitHub',
      },
      channelDescriptions: {
        email: 'Direktes Postfach für Anfragen & Projekte',
        linkedin: 'Berufliches Profil & Netzwerk',
        hackerrank: 'Java-, Python- & C-Auszeichnungen',
        github: 'Repositories & Frontend-Quellcode',
      },
    },
    about: {
      heading: 'Über mich',
      bioPrefix: 'Ich bin ein leidenschaftlicher',
      bioRole: 'Frontend-Entwickler',
      bioSuffix:
        'mit Fokus auf responsive, benutzerfreundliche und visuell ansprechende Web-Erlebnisse. Ich arbeite mit HTML, CSS, JavaScript und modernen Frontend-Technologien, um kreative Ideen in saubere, funktionale und interaktive Websites zu verwandeln.',
      roleTargetLabel: 'Zielrolle',
      roleTargetValue: 'Forward Deployed Engineer',
      educationLabel: 'Studium',
      educationValue: 'Velammal College of Engineering & Technology',
      availabilityLabel: 'Verfügbarkeit',
      availabilityValue: 'Offen für Zusammenarbeit',
      languagesAndToolsLabel: 'Sprachen & Werkzeuge',
      hackerRankLabel: 'HackerRank-Kompetenzen',
      starLabel: 'Stern',
      ptsLabel: 'Pkt.',
      solvedLabel: 'gelöst',
      creationNote:
        'Diese gesamte Portfolio-Website wurde ausschließlich mit Google AI Studio erstellt.',
      viewFeaturedProject: 'Projekt ansehen',
      openResume: 'Lebenslauf öffnen',
    },
    footer: {
      role: 'HARÉIS · Ausschließlich mit Google AI Studio erstellt',
      top: 'Oben',
      projects: 'Projekte',
      contact: 'Kontakt',
      about: 'Über mich',
      resume: 'Lebenslauf',
    },
    resumeModal: {
      title: 'Frontend-Entwickler — Lebenslauf',
      closeAria: 'Lebenslauf schließen',
      summaryHeading: 'Profil',
      summarySuffix:
        'und angehender Forward Deployed Engineer (FDE) mit Fokus auf responsive, benutzerfreundliche und visuell ansprechende Web-Erlebnisse mit HTML, CSS, JavaScript und modernen Frontend-Technologien.',
      toolkitHeading: 'Kerntechnologien & Werkzeuge',
      additionalToolsPrefix: 'Weitere Sprachen & Werkzeuge:',
      hackerRankHeading: 'HackerRank Sprachkompetenz',
      projectsHeading: 'Projekte',
      linksHeading: 'Links & Kontakt',
      savePdf: 'Als PDF speichern',
      downloadButton: 'Lebenslauf laden',
      downloaded: 'Geladen',
    },
  },
  ar: {
    dir: 'ltr',
    langName: 'العربية',
    themeLabels: {
      toLight: 'أبيض',
      toDark: 'داكن',
    },
    loader: {
      subtitle: 'جاري تحميل معرض الأعمال',
      ready: 'جاهز',
      skip: 'تخطي',
    },
    nav: {
      home: 'الرئيسية',
      projects: 'المشاريع',
      contact: 'تواصل معي',
      about: 'نبذة عني',
    },
    hero: {
      eyebrow: 'أنا',
      title: 'مطور واجهات أمامية',
      lead: 'أبني تجارب ويب متجاوبة وسهلة الاستخدام وتفاعلية باستخدام HTML وCSS وJavaScript وتقنيات تطوير الواجهات الحديثة.',
      resume: 'السيرة الذاتية',
      downloadResume: 'تحميل السيرة الذاتية',
      downloaded: 'تم التحميل',
      featuredProject: 'المشروع المميز',
    },
    coreStack: {
      eyebrow: 'التقنيات الأساسية',
      heading: 'HTML وCSS وJavaScript',
      pillars: [
        {
          acronym: 'HTML',
          fullForm: 'HyperText Markup Language',
          summary:
            'بنية مستند دلالية، ومعالم وصول ميسّرة، وتسلسل DOM نظيف ومنظم.',
        },
        {
          acronym: 'CSS',
          fullForm: 'Cascading Style Sheets',
          summary:
            'تصميمات متجاوبة، وعمق زجاجي شفاف، وعزل دقيق للحواف، وحركة سلسة.',
        },
        {
          acronym: 'JS',
          fullForm: 'JavaScript',
          summary:
            'حركة أشرطة مرتبطة بالتمرير، ومنطق حالة تفاعلي، وسلوك ديناميكي في المتصفح.',
        },
      ],
      languageCategory: 'إتقان اللغة',
      starUnit: '★',
      solvedLabel: 'تم حلها',
    },
    featuredProject: {
      title: 'معرض أعمال HARÉIS التفاعلي للمطورين',
      category: 'مشروع مميز',
      discipline: 'تطبيق ويب للواجهات الأمامية',
      stackSummary:
        'HTML · CSS · JavaScript · React · TypeScript · Tailwind CSS',
      description:
        'تم إنشاء موقع معرض الأعمال هذا بالكامل باستخدام Google AI Studio فقط. يبدأ بمشهد دخول مضيء بأشعة سماوية وبنفسجية ثم يكشف عن بنية متجاوبة تدعم الوضعين الداكن والأبيض، وإزالة الخلفية البيضاء للصورة الشخصية داخل المتصفح، وحقل جزيئات كريستالية يتفاعل مع المؤشر، وأشرطة متحركة مرتبطة بالتمرير، وتنقل زجاجي، ودعم لغات EN/DE/AR، وسيرة ذاتية قابلة للتحميل، ونموذج تواصل متحقق.',
      specs: {
        uiLabel: 'أُنشئ بواسطة',
        uiValue: 'Google AI Studio فقط',
        pipelineLabel: 'الصورة والجزيئات',
        pipelineValue: 'عزل دون هالة وكريستالات',
        interactionLabel: 'الأوضاع واللغات',
        interactionValue: 'داكن/أبيض · EN/DE/AR',
        loaderLabel: 'شاشة الدخول',
        loaderValue: 'بوابة فيديو مضيئة',
        cursorLabel: 'تفاعل المؤشر',
        cursorValue: 'التفاف ولمعان وعمق',
        exportLabel: 'تصدير السيرة',
        exportValue: 'HTML دون اتصال وPDF',
      },
      expandAllLabel: 'عرض كل التفاصيل',
      tabbedViewLabel: 'عرض بالتبويبات',
      tabs: [
        {
          id: 'overview',
          label: 'نظرة عامة',
          headline: 'تم إنشاء الموقع بالكامل باستخدام Google AI Studio فقط',
          highlights: [
            {
              label: 'أُنشئ بالكامل عبر Google AI Studio فقط',
              detail:
                'جميع أجزاء موقع معرض الأعمال هذا—بما في ذلك التصميم، وشاشة الدخول المضيئة، والوضعين الداكن والأبيض، ولغات EN/DE/AR، والجزيئات التفاعلية، وعزل الصورة، وتصدير السيرة الذاتية—تم إنشاؤها باستخدام Google AI Studio فقط.',
            },
            {
              label: 'شاشة الدخول والتنقل واللغات',
              detail:
                'شاشة تحميل بصرية بأشعة سماوية وبنفسجية تتلاشى بنعومة نحو شريط تنقل زجاجي ثابت يضم شعار HARÉIS والتبديل بين الداكن والأبيض واللغات الثلاث.',
            },
            {
              label: 'السيرة الذاتية وإمكانية الوصول',
              detail:
                'نافذة سيرة ذاتية بيضاء تدعم التحميل الفوري بصيغة HTML والطباعة كملف PDF مع مؤشرات التركيز وتقليل الحركة عند التفضيل.',
            },
          ],
        },
        {
          id: 'keying',
          label: 'عزل الصورة',
          headline: 'إزالة الخلفية البيضاء من طرف العميل بدون حواف',
          highlights: [
            {
              label: 'بحث العرض من الحواف',
              detail:
                'ينفذ خوارزمية O(N) لفصل الخلفية البيضاء الخارجية مع الحفاظ على تفاصيل القميص والعينين.',
            },
            {
              label: 'تنظيف الحواف بـ 6 حلقات',
              detail:
                'يزيل الحافة الخارجية ويعيد بناء ألوان الانتقال عبر عينات 9×9 لإزالة بقايا ضغط JPEG.',
            },
            {
              label: 'دمج متدرج وعمق حركة',
              detail:
                'يُنشئ صورة PNG شفافة تندمج بنعومة فوق الخلفيات الداكنة والبيضاء مع حركة عمق لطيفة تتبع المؤشر.',
            },
          ],
        },
        {
          id: 'particles',
          label: 'الجزيئات',
          headline: 'حقل جزيئات كريستالية عالي الدقة يتفاعل مع المؤشر',
          highlights: [
            {
              label: 'توزيع متكيف الكثافة',
              detail:
                'يعرض من 115 إلى 245 جزيئاً متعدد الأعماق بألوان الأصفر والأحمر والأخضر والأبيض/الأزرق الثلجي بدقة تصل إلى 2×.',
            },
            {
              label: 'تفاعل المؤشر ولمعان البطاقات',
              detail:
                'يستجيب لحركة المؤشر بدفع لطيف والتفاف وزيادة التوهج، كما ينعكس لمعان زجاجي ديناميكي فوق البطاقات عند التحويم.',
            },
            {
              label: 'عمق التمرير وتعدد الألوان',
              detail:
                'يحرك الجزيئات بسلاسة نسبية أثناء التمرير ويكيف الألوان تلقائياً بين الوضع الداكن والأبيض.',
            },
          ],
        },
        {
          id: 'scroll',
          label: 'التمرير والتواصل',
          headline: 'حركة تمرير سلسة وقنوات تواصل مباشرة',
          highlights: [
            {
              label: 'أشرطة التمرير الحركية',
              detail:
                'يحرك شريطين متقاطعين من HTML وCSS وJavaScript في اتجاهين متعاكسين عبر requestAnimationFrame.',
            },
            {
              label: 'التقنيات واللغات',
              detail:
                'يعرض التسميات الكاملة لـ HTML وCSS وJavaScript إلى جانب شعارات Java وPython وC وإحصائيات HackerRank.',
            },
            {
              label: 'تواصل متعدد القنوات',
              detail:
                'نموذج رسائل متحقق مع نسخ فوري لروابط البريد الإلكتروني وLinkedIn وHackerRank وGitHub.',
            },
          ],
        },
      ],
      backToTop: 'العودة للأعلى',
      openResume: 'فتح السيرة الذاتية',
      githubProfile: 'حساب GitHub',
    },
    secondaryProject: {
      title: 'صفحة ويب لعلامة عطور',
      category: 'مشروع GitHub',
      discipline: 'صفحة هبوط لعلامة تجارية',
      stackSummary: 'HTML (index.html) · CSS (style.css) · صور منتجات',
      description:
        'صفحة عرض عطور متكاملة مبنية من الصفر ببنية HTML دلالية وتنسيقات CSS مخصصة لإبراز المنتجات الفاخرة بتوازن بصري وتباعد دقيق وتصميم متجاوب.',
      specs: {
        filesLabel: 'ملفات المصدر',
        filesValue: 'index.html وstyle.css',
        layoutLabel: 'البنية',
        layoutValue: 'شبكة عرض متجاوبة',
        focusLabel: 'التركيز',
        focusValue: 'واجهة علامة عطور',
      },
      highlightsHeading: 'تفاصيل التنفيذ',
      highlights: [
        {
          label: 'بنية HTML دلالية نظيفة',
          detail:
            'تنظيم أقسام الواجهة الرئيسية وقصة العلامة وعرض المنتجات والتذييل بهيكل HTML واضح وخفيف.',
        },
        {
          label: 'تنسيق بصري مخصص بـ CSS',
          detail:
            'ضبط التسلسل الهرمي للخطوط وإيقاع المساحات وتأثيرات التمرير في ملف تنسيق مخصص.',
        },
        {
          label: 'عرض احترافي للمنتجات',
          detail:
            'دمج صور زجاجات العطور مع نصوص تحريرية موجزة ونقاط توقف متجاوبة للشاشات الصغيرة والكبيرة.',
        },
      ],
      viewRepository: 'عرض المستودع',
      hackerRankProfile: 'ملف HackerRank',
    },
    contact: {
      eyebrow: 'ابقَ على تواصل',
      heading: 'تواصل معي',
      subtitle:
        'تواصل مباشرة عبر البريد الإلكتروني أو الحسابات الاجتماعية، وانسخ الروابط بنقرة واحدة، أو جهز رسالتك أدناه.',
      copy: 'نسخ',
      copied: 'تم النسخ',
      open: 'فتح',
      compose: 'مراسلة',
      openEmailApp: 'فتح في تطبيق البريد',
      copyDraft: 'نسخ المسودة',
      draftCopied: 'تم نسخ المسودة',
      nameLabel: 'الاسم',
      namePlaceholder: 'اسمك',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اكتب رسالتك باختصار...',
      sendButton: 'إرسال الرسالة',
      missingFieldsError: 'يرجى إدخال الاسم والبريد الإلكتروني والرسالة.',
      invalidEmailError: 'يرجى إدخال بريد إلكتروني صحيح.',
      readyTitle: 'الرسالة جاهزة',
      readyBodyPrefix: 'شكراً لك،',
      readyBodySuffix:
        'يمكنك فتح هذه الرسالة مباشرة في تطبيق البريد أو نسخ المسودة.',
      sendAnother: 'إرسال رسالة أخرى',
      channelLabels: {
        email: 'البريد الإلكتروني',
        linkedin: 'LinkedIn',
        hackerrank: 'HackerRank',
        github: 'GitHub',
      },
      channelDescriptions: {
        email: 'بريد مباشر للتعاون والاستفسارات',
        linkedin: 'الملف المهني والشبكة العملية',
        hackerrank: 'شارات Java وPython وC',
        github: 'المستودعات والشيفرات البرمجية',
      },
    },
    about: {
      heading: 'نبذة عني',
      bioPrefix: 'أنا',
      bioRole: 'مطور واجهات أمامية',
      bioSuffix:
        'شغوف أركز على بناء تجارب ويب متجاوبة وسهلة الاستخدام وجذابة بصرياً. أعمل باستخدام HTML وCSS وJavaScript وتقنيات الواجهة الحديثة لتحويل الأفكار الإبداعية إلى مواقع ويب نظيفة وعملية وتفاعلية.',
      roleTargetLabel: 'الدور المستهدف',
      roleTargetValue: 'Forward Deployed Engineer',
      educationLabel: 'الدراسة',
      educationValue: 'كلية فيلامال للهندسة والتكنولوجيا',
      availabilityLabel: 'التوفر',
      availabilityValue: 'متاح للتعاون',
      languagesAndToolsLabel: 'اللغات والأدوات',
      hackerRankLabel: 'كفاءة HackerRank',
      starLabel: 'نجمة',
      ptsLabel: 'نقطة',
      solvedLabel: 'تم حلها',
      creationNote:
        'تم إنشاء موقع معرض الأعمال هذا بالكامل باستخدام Google AI Studio فقط.',
      viewFeaturedProject: 'عرض المشروع المميز',
      openResume: 'فتح السيرة الذاتية',
    },
    footer: {
      role: 'HARÉIS · أُنشئ بالكامل باستخدام Google AI Studio فقط',
      top: 'الأعلى',
      projects: 'المشاريع',
      contact: 'تواصل',
      about: 'نبذة عني',
      resume: 'السيرة الذاتية',
    },
    resumeModal: {
      title: 'مطور واجهات أمامية — السيرة الذاتية',
      closeAria: 'إغلاق السيرة الذاتية',
      summaryHeading: 'نبذة',
      summarySuffix:
        'ومهندس نشر ميداني طموح (FDE) أركز على بناء تجارب ويب متجاوبة وسهلة الاستخدام وجذابة بصرياً باستخدام HTML وCSS وJavaScript وتقنيات الواجهات الحديثة.',
      toolkitHeading: 'التقنيات الأساسية والأدوات',
      additionalToolsPrefix: 'لغات وأدوات إضافية:',
      hackerRankHeading: 'إتقان اللغات في HackerRank',
      projectsHeading: 'المشاريع',
      linksHeading: 'الروابط والتواصل',
      savePdf: 'حفظ كملف PDF',
      downloadButton: 'تحميل السيرة الذاتية',
      downloaded: 'تم التحميل',
    },
  },
};
