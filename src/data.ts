import type { IconKey } from './icons'

export type Lang = 'en' | 'ru'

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

export const CV_DATA: Record<Lang, CVData> = {
  en: {
    meta: {
      name: 'Artyom Nesin',
      handle: '@inesin1',
      title: 'Fullstack & Backend Software Engineer',
      subtitle: 'TypeScript · Node.js · NestJS · Vue 3 · Distributed Systems',
      location: 'Almaty, Kazakhstan',
      citizenship: 'Kazakhstan',
      availability: 'Remote B2B · UTC+5 · CET overlap',
      experience: '5+ years',
      languages: [
        { name: 'Russian', level: 'native' },
        { name: 'English', level: 'professional working proficiency' },
      ],
      cvs: [
        { label: 'Fullstack CV (EN)', href: '/Artyom_Nesin_Fullstack_CV_EN.pdf' },
        { label: 'Backend CV (EN)', href: '/Artyom_Nesin_Backend_CV_EN.pdf' },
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
        'I build and ship web products end to end—from responsive Vue applications to event-driven NestJS services, distributed queues and resilient SaaS integrations.',
      cta: 'Get in touch',
      status: 'Open to remote B2B Fullstack / Backend roles worldwide · UTC+5',
    },
    about: {
      heading: 'About',
      kicker: 'Profile',
      paragraphs: [
        'Fullstack and backend software engineer with 5+ years of commercial experience building TypeScript, Node.js, NestJS and Vue 3 products. I work across responsive SPAs, event-driven services, distributed queues and enterprise integrations.',
        'Recent systems process 100,000+ webhook events daily, with 99.9% delivery reliability and 99.9% uptime for critical business workflows; queue-based rate limiting eliminated upstream HTTP 429s. I have also optimized PostgreSQL workloads to sub-100ms and delivered interfaces used by hundreds of staff each day.',
        'Based in Almaty (UTC+5), open to remote B2B opportunities worldwide with CET working-hours overlap.',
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
            'JWT',
            'OAuth 2.0',
          ],
        },
        {
          name: 'Frontend',
          items: ['Vue 3', 'Composition API', 'Vue Router', 'Pinia', 'Tailwind CSS', 'Reusable UI components'],
        },
        {
          name: 'Databases',
          items: ['PostgreSQL', 'Redis', 'MySQL', 'MariaDB', 'MS SQL'],
        },
        {
          name: 'ORMs',
          items: ['Prisma', 'TypeORM', 'Drizzle', 'Raw SQL'],
        },
        {
          name: 'Queues and messaging',
          items: ['BullMQ', 'RabbitMQ', 'Redis Pub/Sub', 'Idempotency', 'Token-bucket limiting', 'Backoff retries'],
        },
        {
          name: 'Infrastructure',
          items: [
            'Docker',
            'Docker Compose',
            'Kubernetes',
            'GitLab CI/CD',
            'VPS administration',
            'Vercel',
            'Railway',
          ],
        },
        {
          name: 'Observability and testing',
          items: ['Grafana', 'Loki', 'Prometheus', 'OpenTelemetry', 'Jest', 'Vitest'],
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
          role: 'Fullstack / Backend Software Engineer · Acting Tech Lead, Core Integrations',
          period: 'Jan 2024 - Nov 2026',
          note: 'Remote',
          bullets: [
            'Engineered and scaled enterprise production systems across Vue 3 SPAs, NestJS services, distributed queues and external SaaS integrations.',
          ],
          groups: [
            {
              title: 'System 1 · Lead deduplication and merging',
              bullets: [
                'Replaced a third-party duplicate tool with a configurable multi-source merge engine, improving duplicate detection and resolution accuracy from ~70% to 97%.',
                'Built a resilient webhook ingestion pipeline processing 100,000+ events daily. BullMQ distributed queues, Redis token-bucket throttling and exponential backoff eliminated upstream HTTP 429s while maintaining 99.9% delivery reliability.',
              ],
            },
            {
              title:
                'System 2 · Shift scheduling platform and embedded time tracker',
              bullets: [
                'Built a Vue 3 / Pinia scheduling SPA and time tracker embedded in the CRM without a browser extension. It supports 500–700 daily shifts across 3,000 enrolled staff, with optimistic UI updates.',
                'Optimized NestJS and PostgreSQL query execution to sub-100ms during peak shift-start concurrency; implemented two-way role/group sync and attendance analytics.',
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
                'Built and maintained CRM integrations with Naimix and the client’s internal HR/ERP systems, including two-way data and webhook synchronization.',
                'Authored the Webhooks marketplace app from scratch and maintained financial apps with 100,000+ installs.',
                'Acted as Tech Lead for core integrations: reviewed code, mentored engineers, and supported delivery with Docker, Kubernetes, GitLab CI/CD, Grafana, Loki and Prometheus.',
              ],
            },
          ],
          stack: [
            'TypeScript',
            'Vue 3',
            'Pinia',
            'NestJS',
            'Node.js',
            'PostgreSQL',
            'Redis',
            'BullMQ',
            'Docker',
            'Kubernetes',
            'amoCRM',
          ],
        },
        {
          company: 'CodeKids.cc',
          role: 'Lead Fullstack Engineer & Platform Architect',
          period: 'Aug 2022 - Dec 2023',
          note: 'Remote · commercial EdTech platform, handed over to operations',
          bullets: [
            'Architected and delivered a commercial online learning platform serving hundreds of students, tutors and parents, then handed the stable platform to the operations team.',
            'Built three Vue 3 / Pinia portals and a NestJS, PostgreSQL and Redis backend for scheduling, balances, attendance, automated tutor payouts, payment webhooks and Telegram notifications.',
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
          role: 'Fullstack Software Engineer',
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
        'Placed in regional programming competitions (WorldSkills and professional skills olympiads).',
        'Core coursework: software development, systems analysis, database design, technical documentation, advanced mathematics.',
      ],
    },
    contact: {
      heading: "Let's talk",
      kicker: 'Contact',
      blurb:
        'Open to remote Fullstack and Backend B2B opportunities worldwide. Based in UTC+5 with CET working-hours overlap; best reached on Telegram.',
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
          value: 'Almaty, Kazakhstan',
          href: null,
          icon: 'location',
        },
      ],
    },
    ui: {
      now: 'Now',
    },
  },

  ru: {
    meta: {
      name: 'Артём Несин',
      handle: '@inesin1',
      title: 'Fullstack- и backend-разработчик',
      subtitle: 'TypeScript · Node.js · NestJS · Vue 3 · распределённые системы',
      location: 'Алматы, Казахстан',
      citizenship: 'Казахстан',
      availability: 'Удалённо, B2B · UTC+5 · пересечение с CET',
      experience: '5+ лет',
      languages: [
        { name: 'Русский', level: 'родной' },
        { name: 'Английский', level: 'рабочий уровень' },
      ],
      cvs: [
        { label: 'Fullstack CV (EN)', href: '/Artyom_Nesin_Fullstack_CV_EN.pdf' },
        { label: 'Backend CV (EN)', href: '/Artyom_Nesin_Backend_CV_EN.pdf' },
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
        'Создаю и запускаю веб-продукты целиком: от адаптивных Vue SPA до NestJS-сервисов, распределённых очередей и устойчивых SaaS-интеграций.',
      cta: 'Связаться',
      status: 'Открыт к удалённой B2B-работе Fullstack / Backend по всему миру · UTC+5',
    },
    about: {
      heading: 'О себе',
      kicker: 'Профиль',
      paragraphs: [
        'Fullstack- и backend-разработчик с 5+ годами коммерческого опыта на TypeScript, Node.js, NestJS и Vue 3. Создаю продукты целиком: адаптивные SPA, событийные сервисы, распределённые очереди и интеграции с корпоративными SaaS.',
        'Системы обрабатывают более 100 000 событий вебхуков в день с надёжностью доставки 99,9% и обеспечивают 99,9% времени доступности критичных бизнес-процессов; очереди и ограничение частоты запросов устранили HTTP 429 от внешних API. Оптимизировал PostgreSQL-запросы до ответа менее чем за 100 мс и запустил интерфейсы для сотен сотрудников.',
        'Живу в Алматы (UTC+5), открыт к удалённым B2B-проектам по всему миру с пересечением рабочих часов с CET.',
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
          items: ['Node.js', 'NestJS', 'REST API', 'WebSockets', 'JWT', 'OAuth 2.0'],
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
          name: 'Базы данных',
          items: ['PostgreSQL', 'Redis', 'MySQL', 'MariaDB', 'MS SQL'],
        },
        {
          name: 'ORM',
          items: ['Prisma', 'TypeORM', 'Drizzle', 'Чистый SQL'],
        },
        {
          name: 'Очереди и брокеры',
          items: ['BullMQ', 'RabbitMQ', 'Redis Pub/Sub', 'Idempotency', 'Token-bucket limiting', 'Backoff retries'],
        },
        {
          name: 'DevOps',
          items: [
            'Docker',
            'Docker Compose',
            'Kubernetes',
            'GitLab CI/CD',
            'Администрирование VPS',
            'Vercel',
            'Railway',
          ],
        },
        {
          name: 'Мониторинг и тесты',
          items: ['Grafana', 'Loki', 'Prometheus', 'OpenTelemetry', 'Jest', 'Vitest'],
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
          role: 'Fullstack / Backend Software Engineer · Acting Tech Lead, Core Integrations',
          period: 'Январь 2024 - ноябрь 2026',
          note: 'Удалённо',
          bullets: [
            'Разрабатывал и масштабировал корпоративные production-системы: Vue 3 SPA, NestJS-сервисы, распределённые очереди и интеграции с внешними SaaS.',
          ],
          groups: [
            {
              title: 'Система 1 · Контроль дубликатов и объединение лидов',
              bullets: [
                'Заменил сторонний инструмент выявления дублей на настраиваемый механизм объединения данных из нескольких источников, повысив точность с ~70% до 97%.',
                'Создал конвейер вебхуков, обрабатывающий более 100 000 событий в день. Очереди BullMQ, Redis token bucket и экспоненциальный backoff устранили HTTP 429 от внешних API при надёжности доставки 99,9%.',
              ],
            },
            {
              title:
                'Система 2 · Платформа управления таймслотами и тайм-трекер',
              bullets: [
                'Создал SPA на Vue 3 / Pinia с расписанием и тайм-трекером, встроенным в CRM без расширения браузера. Система обрабатывает 500–700 смен в день для 3 000 подключённых сотрудников и использует optimistic UI.',
                'Оптимизировал запросы NestJS и PostgreSQL до менее 100 мс при пиковой нагрузке; реализовал двустороннюю синхронизацию групп/ролей и аналитику посещаемости.',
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
                'Разрабатывал и поддерживал интеграции CRM с Naimix и внутренними HR/ERP-системами клиента, включая двустороннюю синхронизацию данных и вебхуки.',
                'С нуля создал приложение «Вебхуки» для маркетплейса и поддерживал финансовые приложения с суммарно более чем 100 000 установок.',
                'Исполнял обязанности Tech Lead в направлении интеграций: проводил код-ревью, менторил разработчиков и поддерживал инфраструктуру на Docker, Kubernetes, GitLab CI/CD, Grafana, Loki и Prometheus.',
              ],
            },
          ],
          stack: [
            'TypeScript',
            'Vue 3',
            'Pinia',
            'NestJS',
            'Node.js',
            'PostgreSQL',
            'Redis',
            'BullMQ',
            'Docker',
            'Kubernetes',
            'amoCRM',
          ],
        },
        {
          company: 'CodeKids.cc',
          role: 'Lead Fullstack Engineer & Platform Architect',
          period: 'Август 2022 - декабрь 2023',
          note: 'Удалённо · коммерческая EdTech-платформа, передана операционной команде',
          bullets: [
            'Спроектировал и запустил коммерческую платформу онлайн-обучения для сотен учеников, преподавателей и родителей, затем передал стабильную систему операционной команде.',
            'Создал три кабинета на Vue 3 / Pinia и backend на NestJS, PostgreSQL и Redis: расписание, балансы, посещаемость, автоматические выплаты преподавателям, платёжные вебхуки и уведомления Telegram.',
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
          role: 'Fullstack Software Engineer',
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
        'Призовые места в региональных олимпиадах по программированию (WorldSkills, профессиональное мастерство).',
        'Основные дисциплины: разработка ПО, системный анализ, проектирование баз данных, техническая документация, высшая математика.',
      ],
    },
    contact: {
      heading: 'На связи',
      kicker: 'Контакты',
      blurb:
        'Открыт к удалённым B2B-проектам Fullstack и Backend по всему миру. UTC+5, есть пересечение рабочих часов с CET; удобнее всего писать в Telegram.',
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
          value: 'Алматы, Казахстан',
          href: null,
          icon: 'location',
        },
      ],
    },
    ui: {
      now: 'Сейчас',
    },
  },
}
