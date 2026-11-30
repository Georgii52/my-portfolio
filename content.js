// Весь текст страницы (index.html) в одном месте. EN — основной язык, RU — перевод.
// Источник: ~/Documents/Docs/CV-source.html (17.11.2026).
// Телефон намеренно не выводим — страница публичная.
window.CV = {
  contacts: {
    email: "momdzhigeorgii@gmail.com",
    github: "Georgii52",
    telegram: "momdjiphoto",
  },

  en: {
    lang: "en",
    name: "Georgii Momdzhi",
    first: "Georgii",
    last: "Momdzhi",
    role: "Full-stack engineer",
    stackLine: "React · Next.js · TypeScript · Node.js · Go · Python",
    location: "Chișinău, Moldova",
    lede: "Trained as an anaesthesiologist. Now I keep production systems alive — payments, infrastructure, incident response and the interfaces on top.",
    summary:
      "Two+ years of commercial full-stack work on TypeScript, React and Next.js. Right now I run payments, backend and infrastructure for a network of 100+ power-bank rental stations, and build internal tools and AI products for a startup. Before that I led a three-person frontend team: architecture, task distribution, code review.",
    origin: {
      label: "Before code",
      text: "MD from Moscow State University of Medicine and Dentistry, then a residency in anaesthesiology and critical care. Watching vital signs, acting fast when they drop, writing it all down — the same job I do for servers now.",
    },
    labels: {
      experience: "Experience",
      projects: "Selected projects",
      skills: "Skills",
      education: "Education",
      languages: "Languages",
      contact: "Contact",
      now: "now",
      writeMe: "Write to me",
      visit: "Visit",
      cv: "Download CV (PDF)",
      years: "years in production",
      stations: "stations kept online",
      tests: "tests on the payment flow",
      saved: "saved on infra per month",
    },
    jobs: [
      {
        co: "GetEnergy",
        links: ["https://cdb.getenergy.energy/H5/#/"],
        role: "Full-stack engineer",
        period: "Jul 2026 — now",
        place: "Cyprus · remote",
        stack:
          "PHP, WorkerMan, MySQL / AWS RDS, Redis, Next.js, TypeScript, Vue, Docker",
        intro:
          "Power-bank rental network of 100+ smart stations. Took over a legacy vendor codebase with no tests, no CI and manual deploys.",
        points: [
          "Integrated card payments end to end: 3-D Secure, tokenisation, recurring charges, refunds. Designed the risk scheme. 82 automated tests.",
          "Moved production to Docker + AWS RDS with SHA-pinned CI/CD deploys, −$120/month; fixed a socket server crashing ~2,700 times a day.",
          "Led incident response to a server compromise: traced the entry point, kept the evidence, closed the hole, removed a vendor backdoor.",
          "Built station monitoring that tells “offline”, “silent” and “failed to deliver” apart, with auto-reboot of frozen screens.",
          "New merchant cabinet on Next.js: ad campaigns for station screens, moderation, map. Mobile bundle cut from 18.3 MB to 4.5 MB.",
        ],
      },
      {
        co: "Freelance",
        role: "Full-stack developer",
        period: "Jun 2026 — now",
        place: "Chișinău",
        stack:
          "SvelteKit, Next.js 16, TypeScript, Sanity CMS, Tailwind 4, Vercel",
        intro:
          "Client websites, built alone end to end: architecture, content model, Figma to pixel-accurate responsive components, delivery.",
        sites: [
          {
            name: "Kvint",
            url: "https://kvint.md",
            text: "Corporate website for a Moldovan wine and brandy producer. SvelteKit, typed Sanity schemas — the client edits the catalogue without a developer.",
          },
          {
            name: "Kvint Market",
            url: "https://kvint-market.com",
            text: "The producer's online store on the same stack and the same Sanity: price variants, 33 retail stores, redirects from the old CMS.",
          },
          {
            name: "cas.a studio",
            url: "https://www.cas-a.studio",
            text: "Website for a house design studio: Next.js 16 and Sanity, three languages, live chat with managers through Telegram.",
          },
        ],
        points: [],
      },
      {
        co: "Bankai",
        role: "Full-stack / DevOps engineer",
        period: "Jun 2026 — Dec 2026",
        place: "remote · NDA",
        stack:
          "Python (FastAPI, Celery), Next.js 16, TypeScript, Go, PostgreSQL, Redis, Docker",
        intro:
          "Sole developer for a startup with 10+ production services, from spec to production. Cut infrastructure costs by ~$1,800/month.",
        points: [
          "IoT rental backend: real-time telemetry over WebSockets, multi-tenant admin; closed a security incident and hardened the stack.",
          "Ran the fleet: Docker, monitoring with alerts, managed PostgreSQL, runtime upgrades closing active CVEs.",
          "Side tooling: domain panel (registrar + Cloudflare APIs), team VPN provisioning, balance alerts.",
        ],
      },
      {
        co: "ANSARA",
        role: "Team lead, frontend",
        period: "Oct 2025 — May 2026",
        place: "remote",
        stack:
          "Next.js 16, React 19, TypeScript, Tailwind 4, Three.js, 8th Wall, NestJS",
        intro:
          "Led a team of three: architecture, task distribution, code review, the quality bar.",
        points: [
          "Bulk SMS platform, AR glasses try-on in the browser, e-commerce for a construction company (~170 typed modules, 70+ components), studio and furniture shops on the App Router.",
        ],
      },
      {
        co: "LAYOUT",
        links: ["https://layout.agency"],
        role: "Frontend developer",
        period: "Jun 2025 — Oct 2025",
        place: "Chișinău",
        stack: "HTML, CSS, JavaScript",
        intro:
          "Responsive interfaces from Figma, pixel-accurate across breakpoints; worked side by side with designers.",
        points: [],
      },
      {
        co: "OK KINO",
        role: "Frontend developer",
        period: "Sep 2024 — Apr 2025",
        place: "Chișinău",
        stack: "JavaScript, Git",
        intro:
          "Frontend architecture, responsive UI components, usability fixes.",
        points: [],
      },
    ],
    projects: [
      {
        name: "Account registration orchestrator",
        tag: "AI agent",
        stack: "FastAPI · Celery · Playwright CDP · Next.js 16 · PostgreSQL",
        text: "Runs registrations end to end through anti-detect browsers: buys proxies when the pool runs dry, spins up ephemeral fingerprinted profiles, and hands the scenario to an AI vision agent.",
      },
      {
        name: "Fleet access control",
        tag: "Security",
        stack: "Next.js 16 · Drizzle · Auth.js · Go agent",
        text: "Revoking SSH access used to mean logging into every server. Now a Go agent pulls the key set, revocation kills live sessions, and the panel shows ports, firewall rules and an audit trail.",
      },
      {
        name: "AI landing-page editor",
        tag: "LLM",
        stack: "Next.js · React 19 · OpenRouter · Redis",
        text: "Load a page by URL and edit it point-and-click. An LLM rewrites or translates the whole article and keeps the layout; a second model reviews a screenshot of the result.",
      },
      {
        name: "Cash Book",
        tag: "iOS + Telegram",
        stack: "Swift 6 · SwiftUI · SwiftData · Next.js 16 · Neon",
        text: "Shared household finances in MDL and USD. One API, two clients — a Telegram Mini App and a native iOS app with an offline queue.",
      },
      {
        name: "Glassify",
        tag: "AR",
        stack: "8th Wall XR · Three.js · NestJS",
        text: "Open a link and try glasses on: 3D models anchored to your face in real time, tuned from a React admin with live preview.",
      },
      {
        name: "YellowTDS fork",
        tag: "Production",
        stack: "PHP · React",
        text: "Took an open-source traffic distribution system and made it ours: fixed old bugs, extended routing, hardened security. It is the company's main TDS now.",
      },
    ],
    skills: [
      {
        group: "Languages",
        items: "TypeScript, JavaScript, Go, PHP, Python, SQL",
      },
      {
        group: "Frontend",
        items:
          "React 19, Next.js (App Router, RSC, ISR), SvelteKit, Vue, TanStack Query, Zustand, Tailwind, shadcn/ui, Framer Motion",
      },
      {
        group: "Backend",
        items:
          "Node.js, Express, NestJS, Hono, FastAPI, Celery, REST, GraphQL, Zod, LLM APIs",
      },
      {
        group: "Data",
        items: "PostgreSQL, MySQL / RDS, Redis, Drizzle, Sanity, S3",
      },
      {
        group: "Security",
        items:
          "Auth.js, JWT, OAuth, rate limiting, nftables, fail2ban, auditd, incident response",
      },
      {
        group: "Ops",
        items: "Docker, GitHub Actions, Gitea CI, Linux, Nginx, Vitest, Biome",
      },
      { group: "Also", items: "Swift / SwiftUI, Three.js, 8th Wall XR, Expo" },
    ],
    education: [
      {
        what: "Residency, Anaesthesiology & Critical Care",
        where: "City Clinical Hospital No. 52, Moscow",
        period: "2023 — 2025",
      },
      {
        what: "MD, Physician",
        where: "Moscow State University of Medicine and Dentistry",
        period: "2017 — 2023",
      },
    ],
    languages: [
      { name: "Russian", level: "native" },
      { name: "English", level: "C1" },
      { name: "Romanian", level: "B1" },
    ],
  },

  ru: {
    lang: "ru",
    name: "Георгий Момджи",
    first: "Георгий",
    last: "Момджи",
    role: "Full-stack инженер",
    stackLine: "React · Next.js · TypeScript · Node.js · Go · Python",
    location: "Кишинёв, Молдова",
    lede: "По образованию анестезиолог. Теперь держу в живых продакшен: платежи, инфраструктура, разбор инцидентов и интерфейсы поверх всего этого.",
    summary:
      "Больше двух лет коммерческой full-stack разработки на TypeScript, React и Next.js. Сейчас веду платежи, бэкенд и инфраструктуру сети из 100+ станций аренды пауэрбанков и делаю внутренние инструменты и AI-продукты для стартапа. До этого руководил фронтенд-командой из трёх человек: архитектура, распределение задач, код-ревью.",
    origin: {
      label: "До кода",
      text: "Лечфак МГМСУ, затем ординатура по анестезиологии и реаниматологии. Следить за показателями, быстро действовать, когда они падают, и всё записывать — та же работа, что я сейчас делаю с серверами.",
    },
    labels: {
      experience: "Опыт",
      projects: "Избранные проекты",
      skills: "Навыки",
      education: "Образование",
      languages: "Языки",
      contact: "Контакты",
      now: "сейчас",
      writeMe: "Написать мне",
      visit: "Сайт",
      cv: "Скачать резюме (PDF)",
      years: "года в продакшене",
      stations: "станций на связи",
      tests: "теста на платёжный поток",
      saved: "экономии на инфре в месяц",
    },
    jobs: [
      {
        co: "GetEnergy",
        links: ["https://cdb.getenergy.energy/H5/#/"],
        role: "Full-stack инженер",
        period: "июль 2026 — сейчас",
        place: "Кипр · удалённо",
        stack:
          "PHP, WorkerMan, MySQL / AWS RDS, Redis, Next.js, TypeScript, Vue, Docker",
        intro:
          "Сеть из 100+ умных станций аренды пауэрбанков. Достался легаси-код вендора: без тестов, без CI, деплой руками.",
        points: [
          "Подключил карточные платежи целиком: 3-D Secure, токенизация, рекуррентные списания, возвраты. Спроектировал схему рисков. 82 автотеста.",
          "Перевёл прод на Docker + AWS RDS с CI/CD и деплоем по SHA, −$120 в месяц; починил сокет-сервер, который молча падал ~2 700 раз в сутки.",
          "Руководил разбором взлома сервера: нашёл точку входа, сохранил улики, закрыл дыру, убрал бэкдор вендора.",
          "Сделал мониторинг станций, который различает «офлайн», «молчит» и «не доставил», с автоперезагрузкой зависших экранов.",
          "Новый кабинет мерчанта на Next.js: реклама на экранах станций, модерация, карта. Мобильная сборка ужалась с 18,3 до 4,5 МБ.",
        ],
      },
      {
        co: "Фриланс",
        role: "Full-stack разработчик",
        period: "июнь 2026 — сейчас",
        place: "Кишинёв",
        stack:
          "SvelteKit, Next.js 16, TypeScript, Sanity CMS, Tailwind 4, Vercel",
        intro:
          "Сайты для клиентов, целиком в одиночку: архитектура, модель контента, вёрстка из Figma до пикселя, сдача.",
        sites: [
          {
            name: "Kvint",
            url: "https://kvint.md",
            text: "Корпоративный сайт молдавского производителя вина и коньяка. SvelteKit, типизированные схемы Sanity — клиент правит каталог без разработчика.",
          },
          {
            name: "Kvint Market",
            url: "https://kvint-market.com",
            text: "Интернет-магазин того же производителя на том же стеке и общем Sanity: варианты цен, 33 магазина, редиректы со старой CMS.",
          },
          {
            name: "cas.a studio",
            url: "https://www.cas-a.studio",
            text: "Сайт студии дизайн-проектов домов: Next.js 16 и Sanity, три языка, живой чат с менеджерами через Telegram.",
          },
        ],
        points: [],
      },
      {
        co: "Bankai",
        role: "Full-stack / DevOps инженер",
        period: "июнь 2026 — дек. 2026",
        place: "удалённо · NDA",
        stack:
          "Python (FastAPI, Celery), Next.js 16, TypeScript, Go, PostgreSQL, Redis, Docker",
        intro:
          "Единственный разработчик в стартапе с 10+ сервисами в проде — от ТЗ до выката. Срезал расходы на инфраструктуру на ~$1 800 в месяц.",
        points: [
          "Бэкенд IoT-аренды: телеметрия в реальном времени по WebSocket, мультитенантная админка; закрыл инцидент безопасности и укрепил стек.",
          "Вёл парк серверов: Docker, мониторинг с алертами, управляемый PostgreSQL, обновления рантаймов против активных CVE.",
          "Побочные инструменты: панель доменов (регистратор + Cloudflare), выдача VPN команде, алерты по балансам.",
        ],
      },
      {
        co: "ANSARA",
        role: "Тимлид, фронтенд",
        period: "окт. 2025 — май 2026",
        place: "удалённо",
        stack:
          "Next.js 16, React 19, TypeScript, Tailwind 4, Three.js, 8th Wall, NestJS",
        intro:
          "Вёл команду из трёх человек: архитектура, задачи, код-ревью, планка качества.",
        points: [
          "Платформа массовых SMS, AR-примерка очков в браузере, магазин строительной компании (~170 типизированных модулей, 70+ компонентов), сайты студии и мебельного магазина на App Router.",
        ],
      },
      {
        co: "LAYOUT",
        links: ["https://layout.agency"],
        role: "Фронтенд-разработчик",
        period: "июнь 2025 — окт. 2025",
        place: "Кишинёв",
        stack: "HTML, CSS, JavaScript",
        intro:
          "Адаптивные интерфейсы по Figma до пикселя на всех брейкпоинтах, бок о бок с дизайнерами.",
        points: [],
      },
      {
        co: "OK KINO",
        role: "Фронтенд-разработчик",
        period: "сент. 2024 — апр. 2025",
        place: "Кишинёв",
        stack: "JavaScript, Git",
        intro:
          "Фронтенд-архитектура, адаптивные UI-компоненты, улучшения юзабилити.",
        points: [],
      },
    ],
    projects: [
      {
        name: "Оркестратор регистраций",
        tag: "AI-агент",
        stack: "FastAPI · Celery · Playwright CDP · Next.js 16 · PostgreSQL",
        text: "Проводит регистрации целиком через антидетект-браузеры: докупает прокси, когда пул пуст, поднимает одноразовые профили с отпечатками и отдаёт сценарий AI-агенту со зрением.",
      },
      {
        name: "Доступы к парку серверов",
        tag: "Безопасность",
        stack: "Next.js 16 · Drizzle · Auth.js · агент на Go",
        text: "Раньше отозвать SSH-доступ значило зайти на каждый сервер. Теперь агент на Go сам тянет ключи, отзыв рвёт живые сессии, а панель показывает порты, правила файрвола и журнал аудита.",
      },
      {
        name: "AI-редактор лендингов",
        tag: "LLM",
        stack: "Next.js · React 19 · OpenRouter · Redis",
        text: "Открываешь страницу по URL и правишь мышкой. LLM переписывает или переводит всю статью с сохранением вёрстки, вторая модель проверяет скриншот результата.",
      },
      {
        name: "Cash Book",
        tag: "iOS + Telegram",
        stack: "Swift 6 · SwiftUI · SwiftData · Next.js 16 · Neon",
        text: "Общие семейные финансы в леях и долларах. Один API, два клиента — Telegram Mini App и нативное iOS-приложение с офлайн-очередью.",
      },
      {
        name: "Glassify",
        tag: "AR",
        stack: "8th Wall XR · Three.js · NestJS",
        text: "Открыл ссылку — примеряешь очки: 3D-модели держатся на лице в реальном времени, настраиваются из React-админки с живым превью.",
      },
      {
        name: "Форк YellowTDS",
        tag: "Продакшен",
        stack: "PHP · React",
        text: "Взял open-source систему распределения трафика и сделал своей: старые баги, расширенная маршрутизация, безопасность. Теперь это основная TDS компании.",
      },
    ],
    skills: [
      { group: "Языки", items: "TypeScript, JavaScript, Go, PHP, Python, SQL" },
      {
        group: "Фронтенд",
        items:
          "React 19, Next.js (App Router, RSC, ISR), SvelteKit, Vue, TanStack Query, Zustand, Tailwind, shadcn/ui, Framer Motion",
      },
      {
        group: "Бэкенд",
        items:
          "Node.js, Express, NestJS, Hono, FastAPI, Celery, REST, GraphQL, Zod, LLM API",
      },
      {
        group: "Данные",
        items: "PostgreSQL, MySQL / RDS, Redis, Drizzle, Sanity, S3",
      },
      {
        group: "Безопасность",
        items:
          "Auth.js, JWT, OAuth, rate limiting, nftables, fail2ban, auditd, разбор инцидентов",
      },
      {
        group: "Ops",
        items: "Docker, GitHub Actions, Gitea CI, Linux, Nginx, Vitest, Biome",
      },
      { group: "Ещё", items: "Swift / SwiftUI, Three.js, 8th Wall XR, Expo" },
    ],
    education: [
      {
        what: "Ординатура, анестезиология и реаниматология",
        where: "ГКБ № 52, Москва",
        period: "2023 — 2025",
      },
      {
        what: "Лечебное дело, врач",
        where: "МГМСУ им. Евдокимова",
        period: "2017 — 2023",
      },
    ],
    languages: [
      { name: "Русский", level: "родной" },
      { name: "Английский", level: "C1" },
      { name: "Румынский", level: "B1" },
    ],
  },
};

// Общий переключатель языка: ?lang=ru или кнопка; выбор запоминается. EN по умолчанию.
window.cvLang = function () {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "ru" || q === "en") return q;
  try {
    return localStorage.getItem("cv-lang") || "en";
  } catch {
    return "en";
  }
};
window.cvSetLang = function (l) {
  try {
    localStorage.setItem("cv-lang", l);
  } catch {}
  document.documentElement.lang = l;
};
window.esc = function (s) {
  return String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
};
