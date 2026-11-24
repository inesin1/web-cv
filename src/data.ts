import type { IconKey } from './icons'

export type CVLanguage = { name: string; level: string }

export type CVMeta = {
  name: string
  handle: string
  title: string
  subtitle: string
  location: string
  citizenship: string
  availability: string
  experience: string
  languages: CVLanguage[]
  cvs: { label: string; href: string }[]
}

export type CVHero = {
  intro: string
  cta: string
  status: string
}

export type CVAbout = {
  heading: string
  kicker: string
  paragraphs: string[]
}

export type CVStackGroup = { name: string; items: string[] }
export type CVStack = {
  heading: string
  kicker: string
  groups: CVStackGroup[]
}

export type CVLink = { label: string; href: string }

export type CVJobGroup = { title: string; bullets: string[] }

export type CVJob = {
  company: string
  role: string
  period: string
  note: string
  bullets: string[]
  groups?: CVJobGroup[]
  stack: string[]
  links?: CVLink[]
}

export type CVProject = {
  name: string
  role: string
  desc: string
  tags: string[]
  links?: CVLink[]
}

export type CVEducationItem = {
  school: string
  degree: string
  period: string
}

export type CVChannel = {
  label: string
  value: string
  href: string | null
  icon: IconKey
}

export type CVData = {
  meta: CVMeta
  nav: {
    about: string
    stack: string
    experience: string
    projects: string
    education: string
    contact: string
  }
  hero: CVHero
  about: CVAbout
  stack: CVStack
  experience: { heading: string; kicker: string; items: CVJob[] }
  projects: { heading: string; kicker: string; items: CVProject[] }
  education: {
    heading: string
    kicker: string
    items: CVEducationItem[]
    extras: string[]
  }
  contact: {
    heading: string
    kicker: string
    blurb: string
    channels: CVChannel[]
  }
  ui: {
    now: string
  }
}

export const CV_EN: CVData = {
  meta: {
    name: 'Artyom Nesin',
    handle: '@inesin1',
    title: 'Senior Backend Engineer',
    subtitle: 'Node.js · NestJS · TypeScript · Distributed Systems',
    location: 'Batumi, Georgia',
    citizenship: 'Kazakhstan',
    availability: 'Remote B2B · CET / EST overlap · EU relocation',
    experience: '5+ years',
    languages: [
      { name: 'Russian', level: 'native' },
      { name: 'English', level: 'B2, professional working proficiency' },
    ],
    cvs: [
      { label: 'Backend CV (EN)', href: '/Artyom_Nesin_Backend_CV_EN.pdf' },
      { label: 'Fullstack CV (EN)', href: '/Artyom_Nesin_Fullstack_CV_EN.pdf' },
    ],
  },
  nav: {
    about: 'About',
    stack: 'Stack',
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
    contact: 'Contact',
  },
  hero: {
    intro:
      'I design, ship and operate Node.js and NestJS services for event-driven integrations, reliable webhook delivery and transactional billing.',
    cta: 'Get in touch',
    status: 'Open to remote backend roles and EU relocation',
  },
  about: {
    heading: 'About',
    kicker: 'Profile',
    paragraphs: [
      'I have 5+ years of commercial experience with TypeScript, Node.js and NestJS. I take distributed systems from design through production, tune PostgreSQL performance and automate payments and payouts.',
      'At Rocket.red, I built a pipeline that handled 100,000+ webhook events a day and optimized a CRM scheduling system to respond in under 100 ms at peak shift starts.',
    ],
  },
  stack: {
    heading: 'Tech stack',
    kicker: 'What I work with',
    groups: [
      {
        name: 'Languages',
        items: ['TypeScript', 'JavaScript', 'SQL'],
      },
      {
        name: 'Backend',
        items: [
          'Node.js',
          'NestJS',
          'REST APIs',
          'WebSockets',
          'Microservices',
        ],
      },
      {
        name: 'Databases',
        items: ['PostgreSQL', 'Redis', 'MySQL', 'MariaDB', 'MS SQL'],
      },
      {
        name: 'ORMs',
        items: ['Prisma', 'TypeORM', 'Drizzle ORM', 'Raw SQL'],
      },
      {
        name: 'Queues and messaging',
        items: ['BullMQ', 'RabbitMQ', 'Kafka', 'Redis Pub/Sub', 'Token-bucket limiting', 'Backoff retries'],
      },
      {
        name: 'Architecture and security',
        items: ['System Design', 'Clean Architecture', 'Idempotency', 'JWT', 'OAuth 2.0', 'RBAC'],
      },
      {
        name: 'Infrastructure',
        items: [
          'Docker',
          'Docker Compose',
          'Kubernetes',
          'GitLab CI/CD',
          'GitHub Actions',
          'VPS administration',
          'Vercel',
          'Railway',
        ],
      },
      {
        name: 'Observability and testing',
        items: ['Grafana', 'Loki', 'Prometheus', 'OpenTelemetry', 'Jest', 'Vitest', 'Git'],
      },
      {
        name: 'AI-assisted development',
        items: ['Claude Code', 'Codex', 'Hermes'],
      },
      {
        name: 'Frontend',
        items: ['Vue 3', 'Composition API', 'Vue Router', 'Pinia', 'Tailwind CSS', 'Reusable UI components'],
      },
      {
        name: 'Integrations',
        items: [
          'amoCRM / Kommo',
          'Asana',
          'Google APIs',
          'HH.ru',
          'Avito',
          'SuperJob',
          'Naimix',
          'Telegram Bot API',
        ],
      },
      {
        name: 'Also worked with',
        items: ['Kotlin', 'Ktor'],
      },
    ],
  },
  experience: {
    heading: 'Experience',
    kicker: "Where I've worked",
    items: [
      {
        company: 'Rocket.red',
        role: 'Senior Backend Engineer',
        period: 'Jan 2024 - Sep 2026',
        note: 'Remote',
        bullets: [
          'Built production CRM integrations for fintech and payments, retail and delivery operations.',
        ],
        groups: [
          {
            title: 'System 1 · Lead deduplication and merging',
            bullets: [
              'Replaced a third-party duplicate tool with a configurable multi-source merge engine, improving duplicate detection and resolution accuracy from ~70% to 97%.',
              'Built an idempotent webhook ingestion pipeline processing 100,000+ events daily. BullMQ distributed queues, Redis token-bucket throttling and exponential backoff eliminated upstream HTTP 429s while maintaining 99.9% delivery reliability.',
            ],
          },
          {
            title:
              'System 2 · Shift scheduling platform and embedded time tracker',
            bullets: [
              'Built the backend for a CRM-embedded scheduling and time-tracking system at a large food delivery operator. The system handled 500–700 daily shifts and linked attendance analytics to CRM leads and sales.',
              'Optimized NestJS and PostgreSQL to keep response times under 100 ms at peak shift starts.',
            ],
          },
          {
            title:
              'System 3 · Automated job posting across HH.ru, Avito and SuperJob',
            bullets: [
              'Built an event-driven job distribution service triggered by the client HR ERP, with dynamic wage calculations and reusable portal templates; critical rules maintain 90%+ Jest test coverage.',
            ],
          },
          {
            title: 'Additional work and ownership',
            bullets: [
              'Implemented two-way synchronization of CRM roles, groups and records with ERP and contractor platforms via RabbitMQ and webhooks.',
              'Authored the Webhooks marketplace app from scratch and maintained financial apps with 100,000+ installs.',
              'Reviewed code, mentored junior engineers and supported Kubernetes deployments, GitLab CI/CD and observability.',
              'Used AI coding agents to prototype features, generate tests and assist with reviews. Personally reviewed AI-assisted changes for correctness, maintainability and security.',
            ],
          },
        ],
        stack: [
          'TypeScript',
          'NestJS',
          'Node.js',
          'PostgreSQL',
          'Redis',
          'BullMQ',
          'RabbitMQ',
          'Docker',
          'Kubernetes',
          'amoCRM',
        ],
      },
      {
        company: 'CodeKids.cc',
        role: 'Software Engineer',
        period: 'Aug 2022 - Dec 2023',
        note: 'Remote · commercial EdTech platform, handed over to operations',
        bullets: [
          'Architected and delivered a commercial online learning platform serving hundreds of students, tutors and parents, then handed the stable platform to the operations team.',
          'Built a NestJS backend with PostgreSQL and Redis for transactional balance tracking, automated tutor payouts and idempotent payment webhooks.',
          'Built REST APIs and three Vue 3 portals for scheduling and attendance. Deployed services and background workers to Railway.',
        ],
        stack: [
          'NestJS',
          'Vue 3',
          'Pinia',
          'Vue Router',
          'PostgreSQL',
          'Redis',
          'Telegram Bot API',
          'Vercel',
          'Railway',
        ],
        links: [{ label: 'codekids.cc', href: 'https://codekids.cc' }],
      },
      {
        company: 'Zlatoust Municipal Institutions',
        role: 'Backend / Fullstack Software Engineer',
        period: 'Aug 2021 - Jul 2022',
        note: 'Zlatoust, Russia',
        bullets: [
          'As the only developer, designed and built an internal service desk system from scratch (Vue.js, Kotlin/Ktor, MySQL, JWT auth), then rolled it out across seven municipal facilities, improving incident resolution time by over 40%. Also initiated and prototyped an internal document management system.',
          'Administered core medical and accounting systems (BARS MIS, BARS FOMS, 1C: Kamin), worked with digital signatures (Kontur, Treasury), and maintained the hospital IT infrastructure: 200+ workstations, Windows and Linux servers, and the building network across seven floors.',
        ],
        stack: ['Vue.js', 'Kotlin', 'Ktor', 'MySQL', 'JWT'],
      },
    ],
  },
  projects: {
    heading: 'Projects',
    kicker: 'Public code',
    items: [
      {
        name: 'ServiceDesk',
        role: 'Author',
        desc: 'Ticketing and helpdesk system written from scratch as my college final project, later deployed across municipal medical institutions in Zlatoust. Both repositories are public: the Vue client and the Kotlin/Ktor backend.',
        tags: ['Vue.js', 'Kotlin/Ktor', 'MySQL', 'REST'],
        links: [
          {
            label: 'Client',
            href: 'https://github.com/inesin1/ServiceDesk-Client-Vue',
          },
          {
            label: 'Backend',
            href: 'https://github.com/inesin1/ServiceDesk-Backend',
          },
        ],
      },
    ],
  },
  education: {
    heading: 'Education',
    kicker: 'Background',
    items: [
      {
        school: 'Zlatoust Industrial College, P.P. Anosov',
        degree: 'Information Systems & Programming',
        period: 'Graduated with distinction · Sep 2019 - Jun 2023',
      },
    ],
    extras: [
      'Final project: the service desk system later deployed across the medical institutions of the city.',
      'Won and medalled in regional WorldSkills competitions.',
      'Core coursework: software development, systems analysis, database design, technical documentation, advanced mathematics.',
    ],
  },
  contact: {
    heading: "Let's talk",
    kicker: 'Contact',
    blurb:
      'Based in Batumi, Georgia. Open to remote B2B roles with CET or EST overlap and relocation to the EU. Telegram is the best way to reach me.',
    channels: [
      {
        label: 'Email',
        value: 'artyom@nesin.dev',
        href: 'mailto:artyom@nesin.dev',
        icon: 'email',
      },
      {
        label: 'Telegram',
        value: '@kurtr2d',
        href: 'https://t.me/kurtr2d',
        icon: 'telegram',
      },
      {
        label: 'GitHub',
        value: 'github.com/inesin1',
        href: 'https://github.com/inesin1',
        icon: 'github',
      },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/inesin',
        href: 'https://www.linkedin.com/in/inesin/',
        icon: 'linkedin',
      },
      {
        label: 'Book a call',
        value: 'calendly.com/artem-nesin',
        href: 'https://calendly.com/artem-nesin',
        icon: 'calendar',
      },
      {
        label: 'Location',
        value: 'Batumi, Georgia',
        href: null,
        icon: 'location',
      },
    ],
  },
  ui: {
    now: 'Now',
  },
}

export const CV_RU: CVData = {
  meta: {
    name: 'Артём Несин',
    handle: '@inesin1',
    title: 'Senior Backend Engineer',
    subtitle: 'Node.js · NestJS · TypeScript · распределённые системы',
    location: 'Батуми, Грузия',
    citizenship: 'Казахстан',
    availability: 'Удалённо, B2B · пересечение с CET / EST · релокация в ЕС',
    experience: '5+ лет',
    languages: [
      { name: 'Русский', level: 'родной' },
      { name: 'Английский', level: 'B2, рабочий уровень' },
    ],
    cvs: [
      { label: 'Backend CV (EN)', href: '/Artyom_Nesin_Backend_CV_EN.pdf' },
      { label: 'Fullstack CV (EN)', href: '/Artyom_Nesin_Fullstack_CV_EN.pdf' },
    ],
  },
  nav: {
    about: 'О себе',
    stack: 'Стек',
    experience: 'Опыт',
    projects: 'Проекты',
    education: 'Образование',
    contact: 'Контакты',
  },
  hero: {
    intro:
      'Проектирую и запускаю сервисы на Node.js и NestJS для событийных интеграций, надёжной доставки вебхуков и транзакционного биллинга.',
    cta: 'Связаться',
    status: 'Открыт к удалённой работе и релокации в ЕС',
  },
  about: {
    heading: 'О себе',
    kicker: 'Профиль',
    paragraphs: [
      'Более пяти лет коммерческой разработки на TypeScript, Node.js и NestJS. Веду распределённые системы от проектирования до эксплуатации, оптимизирую PostgreSQL и автоматизирую платежи и выплаты.',
      'В Rocket.red построил конвейер, который обрабатывал более 100 000 событий вебхуков в день, и оптимизировал CRM-систему расписаний: на пике, когда сотрудники начинали смены, время ответа было меньше 100 мс.',
    ],
  },
  stack: {
    heading: 'Стек',
    kicker: 'С чем работаю',
    groups: [
      {
        name: 'Языки',
        items: ['TypeScript', 'JavaScript', 'SQL'],
      },
      {
        name: 'Backend',
        items: ['Node.js', 'NestJS', 'REST API', 'WebSockets', 'Микросервисы'],
      },
      {
        name: 'Базы данных',
        items: ['PostgreSQL', 'Redis', 'MySQL', 'MariaDB', 'MS SQL'],
      },
      {
        name: 'ORM',
        items: ['Prisma', 'TypeORM', 'Drizzle ORM', 'Чистый SQL'],
      },
      {
        name: 'Очереди и брокеры',
        items: ['BullMQ', 'RabbitMQ', 'Kafka', 'Redis Pub/Sub', 'Token-bucket limiting', 'Backoff retries'],
      },
      {
        name: 'Архитектура и безопасность',
        items: ['System Design', 'Clean Architecture', 'Idempotency', 'JWT', 'OAuth 2.0', 'RBAC'],
      },
      {
        name: 'DevOps',
        items: [
          'Docker',
          'Docker Compose',
          'Kubernetes',
          'GitLab CI/CD',
          'GitHub Actions',
          'Администрирование VPS',
          'Vercel',
          'Railway',
        ],
      },
      {
        name: 'Мониторинг и тесты',
        items: ['Grafana', 'Loki', 'Prometheus', 'OpenTelemetry', 'Jest', 'Vitest', 'Git'],
      },
      {
        name: 'ИИ-инструменты разработки',
        items: ['Claude Code', 'Codex', 'Hermes'],
      },
      {
        name: 'Frontend',
        items: [
          'Vue 3',
          'Composition API',
          'Vue Router',
          'Pinia',
          'Tailwind CSS',
          'Переиспользуемые UI-компоненты',
        ],
      },
      {
        name: 'Интеграции',
        items: [
          'amoCRM / Kommo',
          'Asana',
          'Google API',
          'HH.ru',
          'Avito',
          'SuperJob',
          'Naimix',
          'Telegram Bot API',
        ],
      },
      {
        name: 'Также работал с',
        items: ['Kotlin', 'Ktor'],
      },
    ],
  },
  experience: {
    heading: 'Опыт',
    kicker: 'Где работал',
    items: [
      {
        company: 'Rocket.red',
        role: 'Senior Backend Engineer',
        period: 'Январь 2024 - сентябрь 2026',
        note: 'Удалённо',
        bullets: [
          'Разрабатывал CRM-интеграции для финтеха, платёжных сервисов, розницы и доставки.',
        ],
        groups: [
          {
            title: 'Система 1 · Контроль дубликатов и объединение лидов',
            bullets: [
              'Заменил сторонний инструмент выявления дублей на настраиваемый механизм объединения данных из нескольких источников, повысив точность с ~70% до 97%.',
              'Создал идемпотентный конвейер вебхуков, обрабатывающий более 100 000 событий в день. Очереди BullMQ, Redis token bucket и экспоненциальный backoff устранили HTTP 429 от внешних API при надёжности доставки 99,9%.',
            ],
          },
          {
            title:
              'Система 2 · Платформа управления таймслотами и тайм-трекер',
            bullets: [
              'Разработал бэкенд встроенной в CRM системы расписаний и учёта времени для крупного сервиса доставки еды. Система обрабатывала 500–700 смен в день и связывала данные о посещаемости с лидами и продажами.',
              'Оптимизировал NestJS и PostgreSQL: время ответа при пиковой нагрузке на старте смен было меньше 100 мс.',
            ],
          },
          {
            title:
              'Система 3 · Автоматизация публикации вакансий (HH, Avito, SuperJob)',
            bullets: [
              'Создал событийный сервис публикации вакансий на HH.ru, Avito и SuperJob по сигналам из HR/ERP-системы клиента: расчёт ставок и переиспользуемые шаблоны под каждую площадку. Покрытие критичной бизнес-логики тестами Jest — более 90%.',
            ],
          },
          {
            title: 'Дополнительные проекты и зона ответственности',
            bullets: [
              'Реализовал двустороннюю синхронизацию ролей, групп и записей CRM с ERP и платформами подрядчиков через RabbitMQ и вебхуки.',
              'С нуля создал приложение «Вебхуки» для маркетплейса и поддерживал финансовые приложения с суммарно более чем 100 000 установок.',
              'Проводил код-ревью, помогал младшим разработчикам, поддерживал развёртывание в Kubernetes, GitLab CI/CD и мониторинг.',
              'Использовал ИИ-агентов для прототипирования, написания тестов и код-ревью. Лично проверял корректность, сопровождаемость и безопасность изменений.',
            ],
          },
        ],
        stack: [
          'TypeScript',
          'NestJS',
          'Node.js',
          'PostgreSQL',
          'Redis',
          'BullMQ',
          'RabbitMQ',
          'Docker',
          'Kubernetes',
          'amoCRM',
        ],
      },
      {
        company: 'CodeKids.cc',
        role: 'Software Engineer',
        period: 'Август 2022 - декабрь 2023',
        note: 'Удалённо · коммерческая EdTech-платформа, передана операционной команде',
        bullets: [
          'Спроектировал и запустил коммерческую платформу онлайн-обучения для сотен учеников, преподавателей и родителей, затем передал стабильную систему операционной команде.',
          'Разработал бэкенд на NestJS, PostgreSQL и Redis для транзакционного учёта балансов, автоматических выплат преподавателям и идемпотентной обработки платёжных вебхуков.',
          'Создал REST API и три кабинета на Vue 3 для расписания и учёта посещаемости. Развернул сервисы и фоновые задачи на Railway.',
        ],
        stack: [
          'NestJS',
          'Vue 3',
          'Pinia',
          'Vue Router',
          'PostgreSQL',
          'Redis',
          'Telegram Bot API',
          'Vercel',
          'Railway',
        ],
        links: [{ label: 'codekids.cc', href: 'https://codekids.cc' }],
      },
      {
        company: 'Муниципальные учреждения Златоуста',
        role: 'Backend / Fullstack Software Engineer',
        period: 'Август 2021 - июль 2022',
        note: 'Златоуст, Россия',
        bullets: [
          'Как единственный разработчик спроектировал и построил с нуля внутреннюю систему Service Desk (Vue.js, Kotlin/Ktor, MySQL, JWT-авторизация), затем самостоятельно развернул её в 7 муниципальных учреждениях города и округа, сократив время разрешения IT-инцидентов более чем на 40%. Инициировал и спрототипировал внутреннюю систему электронного документооборота.',
          'Администрировал ключевые медицинские и учётные системы (БАРС МИС, БАРС ФОМС, 1С: Камин), работал с электронными подписями (Контур, Казначейство), поддерживал IT-инфраструктуру больницы: 200+ рабочих станций, серверы Windows и Linux, сеть здания на 7 этажей.',
        ],
        stack: ['Vue.js', 'Kotlin', 'Ktor', 'MySQL', 'JWT'],
      },
    ],
  },
  projects: {
    heading: 'Проекты',
    kicker: 'Публичный код',
    items: [
      {
        name: 'ServiceDesk',
        role: 'Автор',
        desc: 'Система тикетинга и helpdesk, написанная с нуля как дипломный проект, позже внедрённая в муниципальных медицинских учреждениях Златоуста. Оба репозитория открыты: клиент на Vue и бэкенд на Kotlin/Ktor.',
        tags: ['Vue.js', 'Kotlin/Ktor', 'MySQL', 'REST'],
        links: [
          {
            label: 'Client',
            href: 'https://github.com/inesin1/ServiceDesk-Client-Vue',
          },
          {
            label: 'Backend',
            href: 'https://github.com/inesin1/ServiceDesk-Backend',
          },
        ],
      },
    ],
  },
  education: {
    heading: 'Образование',
    kicker: 'Бэкграунд',
    items: [
      {
        school: 'Златоустовский индустриальный колледж им. П. П. Аносова',
        degree: 'Информационные системы и программирование',
        period: 'Красный диплом · сентябрь 2019 - июнь 2023',
      },
    ],
    extras: [
      'Дипломный проект — та же система Service Desk, что позже была внедрена в медицинских учреждениях города.',
      'Победитель и призёр региональных соревнований WorldSkills.',
      'Основные дисциплины: разработка ПО, системный анализ, проектирование баз данных, техническая документация, высшая математика.',
    ],
  },
  contact: {
    heading: 'На связи',
    kicker: 'Контакты',
    blurb:
      'Живу в Батуми. Открыт к удалённой работе по B2B с пересечением рабочих часов с CET или EST и к переезду в ЕС. Удобнее всего связаться со мной в Telegram.',
    channels: [
      {
        label: 'Email',
        value: 'artyom@nesin.dev',
        href: 'mailto:artyom@nesin.dev',
        icon: 'email',
      },
      {
        label: 'Telegram',
        value: '@kurtr2d',
        href: 'https://t.me/kurtr2d',
        icon: 'telegram',
      },
      {
        label: 'GitHub',
        value: 'github.com/inesin1',
        href: 'https://github.com/inesin1',
        icon: 'github',
      },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/inesin',
        href: 'https://www.linkedin.com/in/inesin/',
        icon: 'linkedin',
      },
      {
        label: 'Созвон',
        value: 'calendly.com/artem-nesin',
        href: 'https://calendly.com/artem-nesin',
        icon: 'calendar',
      },
      {
        label: 'Локация',
        value: 'Батуми, Грузия',
        href: null,
        icon: 'location',
      },
    ],
  },
  ui: {
    now: 'Сейчас',
  },
}
