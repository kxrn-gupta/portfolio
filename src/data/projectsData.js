export const projectsData = [
  {
    id: 'win-optimizer-pro',
    title: 'Win-Optimizer-Pro',
    subtitle: 'Microsoft Windows Package Manager (winget)',
    category: 'System & Utility',
    role: 'Author & System Architect (Karan Gupta)',
    statusBadge: 'Published in Microsoft winget Registry',
    description: 'A high-performance Windows system optimization utility. Now officially accepted into the Microsoft Windows Package Manager registry.',
    longDescription: 'Win-Optimizer-Pro is a high-performance Windows system optimization utility designed to clean temporary junk, optimize system settings, and enhance overall PC performance. Officially accepted and published into the Microsoft Windows Package Manager (winget) repository for instant terminal deployment.',
    overview: 'Win-Optimizer-Pro is a native, lightweight system utility engineered to aggressively reclaim Windows memory, purge deep system cache, disable non-essential background telemetry services, and accelerate response times on resource-constrained PCs. Developed in C++ without heavy runtime dependencies, it executes instantly and leaves zero lingering background processes.',
    command: 'winget install win-optimizer-pro',
    externalUrl: 'https://github.com/kxrn-gupta/Win-Optimizer-Pro',
    ctaText: 'View on GitHub & Registry',
    tags: ['C++', 'Windows CLI', 'winget', 'System Utility', 'Win32 API'],
    icon: '⚡',
    accent: '#22c55e',
    featured: true,
    highlights: [
      'Officially accepted and published into Microsoft\'s microsoft/winget-pkgs central repository for instant CLI deployment.',
      'Native C++ static compilation delivering near-instant startup latency (<15ms) and ultra-low RAM footprint.',
      'Automated memory working-set trimming algorithm yielding up to 35% instantaneous memory recovery.',
      'Technical architecture and system engineering breakdown published on DEV Community.',
      'Clean CLI pipeline with granular rollback protection and dry-run safety modes.'
    ],
    specs: {
      language: 'Rust / Tauri / React & C++ (Win32 API)',
      platform: 'Windows 10 / Windows 11 (x64 / ARM64)',
      distribution: 'Microsoft winget / GitHub Releases',
      license: 'MIT Open Source',
      author: 'Karan Gupta (karan5028ji)'
    },
    timeline: [
      {
        version: 'v1.0.0',
        date: '2026',
        milestone: 'Initial release with system junk purge and working-set RAM optimization.'
      },
      {
        version: 'v2.1.7',
        date: 'October 2026',
        milestone: 'Shipped Deep Boot Guard (Ghost Startup Inspector), JSON rollback engine, and official Microsoft Winget PR #445088 merged.'
      }
    ]
  },
  {
    id: 'duskymoon-productions',
    title: 'DuskyMoon Productions',
    subtitle: 'Digital Solutions Hub · CEO & Founder',
    category: 'Enterprise & Media',
    role: 'CEO & Founder (Kxrn / Chitresh Gupta)',
    statusBadge: 'Active Creative Hub & Label',
    description: 'Established a creative digital solutions hub managing end-to-end project lifecycles, cinematic web aesthetics, and color grading.',
    longDescription: 'Established a creative digital solutions hub. Managed end-to-end project lifecycles, focusing on cinematic web aesthetics, modern color grading, premium UI design, and delivering top-tier digital assets to clients.',
    overview: 'DuskyMoon Productions is the independent creative, music, and book publishing division of Gupta Ventures founded by Kxrn (Chitresh Gupta / Karan Gupta) based in New Delhi, India. It operates across sound engineering, music catalogue distribution, commercial book publishing, and editorial essays.',
    externalUrl: 'https://duskymoon.vercel.app',
    ctaText: 'Visit DuskyMoon Hub',
    cardCtaLabel: 'View Case Study',
    tags: ['CEO & Founder', 'Music Label', 'Book Publishing', 'Editorial', 'Digital Hub'],
    icon: '🌙',
    accent: '#3b82f6',
    featured: true,
    highlights: [
      'Official independent production house managing the music release catalog for artist alias Kxrn across Spotify, Apple Music, JioSaavn, and Shazam.',
      'Official book publishing imprint & editorial house under parent company Gupta Ventures (duskymoon.vercel.app/publishing).',
      'Documented as an entity in Wikidata (Q141645806) and Discogs (l4714698).',
      'Full in-house audio mastering, spectral balance, and DSP mixing pipeline.'
    ],
    specs: {
      organization: 'DuskyMoon Productions',
      parentCompany: 'Gupta Ventures',
      founder: 'Kxrn (Karan Gupta / Chitresh Gupta)',
      siblingDivision: 'NOIRWEAR (noirwear.in)',
      location: 'New Delhi, India',
      status: 'Active Creative & Publishing Division',
      website: 'duskymoon.vercel.app'
    },
    timeline: [
      {
        version: 'Founding',
        date: '2024',
        milestone: 'Establishment of DuskyMoon Productions as an independent music and media brand.'
      },
      {
        version: 'Expansion',
        date: '2026',
        milestone: 'Integration of digital solutions, web architecture, and full DSP discography distribution.'
      }
    ]
  },
  {
    id: 'swarmforge',
    title: 'SwarmForge',
    subtitle: 'Autonomous AI Multi-Agent Orchestration Framework',
    category: 'AI & Systems',
    role: 'Lead Architect & Framework Author (Kxrn)',
    statusBadge: 'CoderLegion Staff Pick & Editorial Feature',
    description: 'Enables autonomous subagent delegation, distributed workflows, and parallel execution for complex task solving.',
    longDescription: 'SwarmForge is an enterprise-grade multi-agent orchestration framework built for autonomous task decomposition, subagent delegation, and parallel LLM execution. It enables developers to coordinate specialized AI agents for complex coding, research, and data processing workflows.',
    overview: 'SwarmForge was conceived to solve the problem of coordinating autonomous AI agents on aging, resource-constrained developer hardware without recurring commercial API expenses. Built on an asynchronous event-driven architecture, SwarmForge decomposes monolithic engineering tasks into discrete roles (planners, researchers, coders, verifiers) and routes execution deterministically across local LLM runtimes.',
    externalUrl: 'https://coderlegion.com/27523/building-zero-cost-multi-agent-orchestrators-local-assistants-journey-with-swarmforge',
    ctaText: 'Read Architecture Paper',
    tags: ['Python', 'AI Agents', 'Multi-Agent', 'Orchestration', 'LLM', 'Event Bus'],
    icon: '🐝',
    accent: '#f59e0b',
    featured: true,
    highlights: [
      'Selected as an official Staff Pick by the CoderLegion editorial board for pioneering zero-cost local multi-agent orchestration.',
      'Asynchronous event bus supporting parallel execution across isolated subagent workspace branches.',
      'Deterministic hierarchical prompt router ensuring high-precision context decomposition.',
      'Ephemeral context pruning mechanism preventing token exhaustion during multi-step long-horizon missions.'
    ],
    specs: {
      language: 'Python 3.11+ / Asyncio',
      architecture: 'Event-Driven Multi-Agent Bus',
      runtime: 'Local LLMs (Ollama / GGUF) & REST APIs',
      documentation: 'CoderLegion Paper / Zenodo Archival DOI',
      author: 'Kxrn Gupta (Karan Gupta)'
    },
    timeline: [
      {
        version: 'v0.9-alpha',
        date: '2026',
        milestone: 'Proof of concept for zero-cost subagent delegation on consumer hardware.'
      },
      {
        version: 'Staff Pick',
        date: '2026',
        milestone: 'Editorial feature published on CoderLegion; syndicated to HackerNoon Tech Brief podcast.'
      }
    ]
  },
  {
    id: 'tauri-plugin-sync',
    title: 'tauri-plugin-sync',
    subtitle: 'Enterprise Local-First SQLite Sync Engine for Tauri v2',
    category: 'System & Utility',
    role: 'Author & Core Architect (Karan Gupta)',
    statusBadge: 'Official Tauri v2 Plugin Standard',
    description: 'Built for desktop applications requiring seamless offline-first state synchronization, featuring Change Data Capture (CDC) and a Rust Builder API.',
    longDescription: 'tauri-plugin-sync is an enterprise-grade, local-first SQLite synchronization engine built specifically for Tauri v2 desktop applications. Featuring Change Data Capture (CDC) via SQLite triggers, a first-class Rust Builder API, zero IPC credential exposure, WAL mode multi-thread concurrency, and a zero-config guest-JS SDK.',
    overview: 'Engineered to eliminate latency and cloud dependency for desktop applications. tauri-plugin-sync captures real-time database modifications via SQLite triggers and pushes batched, cryptographically secured deltas over HTTP with foreign key deferral and automatic exponential backoff.',
    command: 'cargo add tauri-plugin-sync',
    externalUrl: 'https://github.com/kxrn-gupta/tauri-plugin-sync',
    ctaText: 'View on GitHub',
    tags: ['Rust', 'Tauri v2', 'SQLite', 'Local-First', 'CDC', 'TypeScript'],
    icon: '🔄',
    accent: '#06b6d4',
    featured: true,
    highlights: [
      'First-class Rust Builder pattern with fallback to tauri.conf.json static configuration.',
      'Strict IPC security: Bearer tokens and DB paths kept strictly in Rust memory, preventing XSS credential theft.',
      'Granular Tauri v2 permissions system (permissions/default.toml) and scoped capability files.',
      'Zero-config TypeScript frontend SDK (SyncManager.init()) with full reactive status callbacks.',
      'Change Data Capture (CDC) triggers with Write-Ahead Logging (WAL) concurrency.'
    ],
    specs: {
      language: 'Rust 2021 & TypeScript',
      framework: 'Tauri v2 Plugin Ecosystem',
      database: 'SQLite (WAL Mode & CDC Triggers)',
      architecture: 'Local-First Asynchronous Actor Loop',
      license: 'MIT / Apache-2.0',
      author: 'Karan Gupta (kxrn-gupta)'
    },
    timeline: [
      {
        version: 'v0.1.0',
        date: 'October 2026',
        milestone: 'Initial release with trigger-based CDC, WAL concurrency, and bi-directional delta synchronization.'
      },
      {
        version: 'Architecture Refactor',
        date: 'October 2026',
        milestone: 'Implemented official Tauri Builder API, strict IPC hardening, and granular permission sets following maintainer review.'
      }
    ]
  },
  {
    id: 'noir-studio',
    title: 'NOIRWEAR (Noir Studio)',
    subtitle: 'Luxury Streetwear · Gupta Ventures Apparel Division',
    category: 'Enterprise & Media',
    role: 'Founder & Creative Director (Kxrn Gupta)',
    statusBadge: 'Pre-Launch Live · noirwear.in',
    description: 'Luxury clothing and contemporary streetwear brand (NOIRWEAR) operating as the D2C apparel division under parent company Gupta Ventures.',
    longDescription: 'NOIRWEAR (Noir Studio) is a luxury clothing and modern streetwear brand operating under parent company Gupta Ventures. Focused on crafting high-end heavyweight streetwear, minimalist dark-palette silhouettes, and bespoke capsule drops.',
    overview: 'NOIRWEAR (live in pre-launch at noirwear.in) is a luxury clothing and apparel brand founded by Karan Gupta under parent company Gupta Ventures. Built around refined dark-luxury aesthetics, heavyweight 240–430 GSM fabrics, and limited-edition streetwear drops.',
    preLaunchUrl: 'https://www.noirwear.in',
    externalUrl: 'https://www.noirwear.in',
    ctaText: 'Visit Pre-Launch',
    tags: ['Luxury Clothing Brand', 'NOIRWEAR', 'Streetwear', 'Gupta Ventures', 'Apparel Design'],
    icon: '🧥',
    accent: '#a855f7',
    featured: true,
    highlights: [
      'Official luxury streetwear division under parent organization Gupta Ventures (noirwear.in).',
      'Signature dark-luxury streetwear silhouettes, heavyweight textiles, and limited-edition capsule drops.',
      'Minimalist monochrome & obsidian brand identity engineered for modern luxury fashion.',
      'Direct-to-consumer pre-launch experience live at noirwear.in.'
    ],
    specs: {
      enterprise: 'NOIRWEAR (Noir Studio)',
      industry: 'Luxury Clothing & Streetwear',
      parentEntity: 'Gupta Ventures',
      founder: 'Kxrn Gupta (Karan Gupta)',
      website: 'https://www.noirwear.in'
    },
    timeline: [
      {
        version: 'Brand Atelier',
        date: '2026',
        milestone: 'Capsule silhouettes, textile sourcing, and NOIRWEAR luxury clothing identity established.'
      },
      {
        version: 'Pre-Launch',
        date: '2026',
        milestone: 'Official pre-launch portal deployed at noirwear.in under Gupta Ventures.'
      }
    ]
  },
  {
    id: 'roothi-radhe',
    title: 'Roothi Radhe',
    subtitle: 'Devotional Lo-Fi Single · Kxrn ft. Ankit',
    category: 'Music & Sound',
    role: 'Composer, Co-Producer & Mixing Engineer (Kxrn)',
    statusBadge: 'Latest Release · DMP-002',
    description: 'A soulful Devotional Lo-Fi track featuring Ankit, blending calming lo-fi beats, choir harmonies, and emotional vocals.',
    longDescription: 'Roothi Radhe (Catalog: DMP-002, UPC: 643709499920) is a Devotional Lo-Fi release under DuskyMoon Productions. Composed by Chitresh Gupta, written and sung by Ankit, and produced with Aman Yadav.',
    overview: 'Roothi Radhe captures the serene twilight at the banks of the Yamuna through calming lo-fi textures, grand choir harmonies, and expressive Hindi vocals — verified across MusicBrainz (020c9815-dc1d-40c4-8efa-7918a233fdf6) and Wikidata (Q141696296).',
    externalUrl: 'https://www.jiosaavn.com/song/roothi-radhe/Fz9dQw1kAQo',
    ctaText: 'Stream on JioSaavn',
    tags: ['Devotional Lo-Fi', 'Kxrn', 'Ankit', 'DuskyMoon Productions', 'DMP-002'],
    icon: '🪷',
    accent: '#f59e0b',
    image: '/roothi-radhe-cover.jpg',
    featured: false,
    highlights: [
      'Composed by Chitresh Gupta with vocals & lyrics by Ankit, co-produced with Aman Yadav.',
      'Verified on MusicBrainz (020c9815-dc1d-40c4-8efa-7918a233fdf6) and Wikidata (Q141696296).',
      'Catalog DMP-002 (UPC: 643709499920) distributed globally under ℗ 2026 DuskyMoon Productions.',
      'Available on JioSaavn, Shazam, Spotify, and Apple Music.'
    ],
    specs: {
      artist: 'Kxrn ft. Ankit',
      composer: 'Chitresh Gupta',
      producers: 'Kxrn, Aman Yadav',
      label: '℗ 2026 DuskyMoon Productions',
      catalog: 'DMP-002 · UPC 643709499920',
      releaseDate: 'October 11, 2026'
    },
    timeline: [
      {
        version: 'Single Release',
        date: 'October 11, 2026',
        milestone: 'Released globally as DMP-002 under DuskyMoon Productions.'
      }
    ]
  },
  {
    id: 'sapne',
    title: 'Sapne',
    subtitle: 'Music Track Release · Alias Kxrn',
    category: 'Music & Sound',
    role: 'Music Producer, Composer & Mixing Engineer (Alias: Kxrn)',
    statusBadge: 'Official Single Release',
    description: 'An independent music track release featuring Ankit, highlighting creative direction, technical audio production, and sound engineering.',
    longDescription: 'Released under my musical alias, Kxrn. An independent music track release featuring Ankit. This project highlights my creative direction, technical audio production, mixing, mastering, and sound engineering skills.',
    overview: 'Sapne is an independent Indian music release composed, produced, and mixed by Kxrn featuring Ankit. Released under the DuskyMoon Productions banner, the track combines ambient soundscapes, modern hip-hop rhythm structures, and warm spectral balancing.',
    externalUrl: 'https://open.spotify.com/artist/57sDiEfeHnIZX2g7gvPBR2',
    ctaText: 'Stream on Spotify',
    tags: ['Alias: Kxrn', 'Music Production', 'Sound Engineering', 'Mixing & Mastering', 'Hip-Hop'],
    icon: '🎵',
    accent: '#ec4899',
    image: '/sapne-cover.jpg',
    featured: false,
    highlights: [
      'Composed, arranged, and sound-designed from ground up in FL Studio 21.',
      'In-house multi-band compression, dynamic EQ carving, and spatial stereo imaging.',
      'Distributed globally across Spotify, Apple Music, YouTube Music, and Shazam.',
      'Published under independent label ℗ 2025 DuskyMoon Productions.'
    ],
    specs: {
      artist: 'kxrn gupta ft. Ankit',
      producer: 'Kxrn',
      composer: 'Kxrn Gupta',
      mixingMastering: 'Kxrn (DuskyMoon Studio)',
      label: '℗ 2025 DuskyMoon Productions',
      releaseDate: 'April 19, 2025'
    },
    timeline: [
      {
        version: 'Single Release',
        date: 'April 19, 2025',
        milestone: 'Track published globally across Apple Music, Spotify, and major streaming platforms under ℗ 2025 DuskyMoon Productions.'
      }
    ]
  }
];
