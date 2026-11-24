const sharedStack = ['TypeScript', 'JavaScript', 'SQL', 'Node.js', 'NestJS', 'WebSockets', 'JWT', 'OAuth 2.0', 'RBAC', 'System Design', 'Clean Architecture', 'Vue 3', 'Composition API', 'Vue Router', 'Pinia', 'Tailwind CSS', 'PostgreSQL', 'Redis', 'MySQL', 'MariaDB', 'MS SQL', 'Prisma', 'TypeORM', 'Drizzle ORM', 'BullMQ', 'RabbitMQ', 'Kafka', 'Redis Pub/Sub', 'Idempotency', 'Token-bucket limiting', 'Backoff retries', 'Docker', 'Docker Compose', 'Kubernetes', 'GitLab CI/CD', 'GitHub Actions', 'Vercel', 'Railway', 'Grafana', 'Loki', 'Prometheus', 'OpenTelemetry', 'Jest', 'Vitest', 'Git', 'Claude Code', 'Codex', 'Hermes', 'Kotlin', 'Ktor'];
const localeFacts = {
  en: {
    location: 'Batumi, Georgia', experience: '5+ years',
    companies: ['Rocket.red', 'CodeKids.cc', 'Zlatoust Municipal Institutions'],
    periods: ['Jan 2024 - Sep 2026', 'Aug 2022 - Dec 2023', 'Aug 2021 - Jul 2022'],
    stack: [...sharedStack, 'REST APIs', 'Microservices'],
    facts: [
      ['97%', /System 1[\s\S]*?improving duplicate detection and resolution accuracy from ~70% to 97%/],
      ['100,000+ webhook events daily', /System 1[\s\S]*?processing 100,000\+ events daily/],
      ['500–700 daily shifts', /System 2[\s\S]*?500–700 daily shifts/],
      ['under 100 ms response time', /System 2[\s\S]*?response times under 100 ms/],
      ['90%+ test coverage', /System 3[\s\S]*?90%\+ Jest test coverage/],
    ],
  },
  ru: {
    location: 'Батуми, Грузия', experience: '5+ лет',
    companies: ['Rocket.red', 'CodeKids.cc', 'Муниципальные учреждения Златоуста'],
    periods: ['Январь 2024 - сентябрь 2026', 'Август 2022 - декабрь 2023', 'Август 2021 - июль 2022'],
    stack: [...sharedStack, 'REST API', 'Микросервисы'],
    facts: [
      ['97%', /Система 1[\s\S]*?повысив точность с ~70% до 97%/],
      ['100 000+ событий вебхуков в день', /Система 1[\s\S]*?обрабатывающий более 100 000 событий в день/],
      ['500–700 смен в день', /Система 2[\s\S]*?500–700 смен в день/],
      ['under 100 ms response time', /Система 2[\s\S]*?время ответа[^.]*меньше 100 мс/],
      ['90%+ Jest coverage', /Система 3[\s\S]*?более 90%/],
    ],
  },
};

function strings(value) {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

export function validateContent(data) {
  const errors = [];
  for (const lang of ['en', 'ru']) {
    const cv = data?.[lang];
    const facts = localeFacts[lang];
    if (!cv) { errors.push(`${lang}: missing CV data`); continue; }
    if (cv.meta?.location !== facts.location) errors.push(`${lang}: expected exact location and country "${facts.location}"`);
    if (cv.contact?.channels?.find((channel) => channel.icon === 'location')?.value !== facts.location) errors.push(`${lang}: contact location must match ${facts.location}`);
    if (!cv.meta?.experience?.includes(facts.experience)) errors.push(`${lang}: expected experience metric ${facts.experience}`);
    const stack = cv.stack?.groups?.flatMap((group) => group.items ?? []) ?? [];
    for (const tech of facts.stack) if (!stack.includes(tech)) errors.push(`${lang}: missing exact core technology ${tech}`);
    const jobs = cv.experience?.items;
    if (!Array.isArray(jobs)) { errors.push(`${lang}: missing employment history`); continue; }
    if (jobs.length !== facts.companies.length) errors.push(`${lang}: expected ${facts.companies.length} jobs; found ${jobs.length}`);
    for (let i = 0; i < facts.companies.length; i++) {
      const job = jobs[i];
      if (!job) { errors.push(`${lang}: missing job at position ${i + 1} (${facts.companies[i]})`); continue; }
      if (job.company !== facts.companies[i]) errors.push(`${lang}: expected ${facts.companies[i]} at employment position ${i + 1}; found ${job.company}`);
      if (job.period !== facts.periods[i]) errors.push(`${lang}: expected employment period "${facts.periods[i]}" for ${facts.companies[i]}; found "${job.period}"`);
      const jobText = strings(job).join(' ');
      for (const [name, pattern] of facts.facts) {
        // Metrics belong to their named experience subsection, not unrelated CV text.
        if (i === 0 && !pattern.test(jobText)) errors.push(`${lang}: missing or changed ${name} in ${facts.companies[0]} experience`);
      }
    }
  }
  if (errors.length) throw new Error(errors.join('\n'));
  return true;
}
