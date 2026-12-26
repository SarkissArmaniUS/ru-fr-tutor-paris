import type { Locale } from "./config";

export type LevelCode = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface BookingCopy {
  trigger: string;
  title: string;
  intro: string;
  format: string;
  formatTrial: string;
  formatLesson: string;
  formatPackage: string;
  level: string;
  mode: string;
  modeOnsite: string;
  modeOnline: string;
  slot: string;
  slotPlaceholder: string;
  name: string;
  email: string;
  notes: string;
  notesPlaceholder: string;
  submit: string;
  cancel: string;
  close: string;
  subject: string;
  bodyIntro: string;
}

export interface ExtraCopy {
  nav: {
    benefits: string;
    levels: string;
    pricing: string;
    faq: string;
    contact: string;
    programme: string;
    teacher: string;
  };
  themeLabel: string;
  replyCard: { label: string; title: string };
  levelGuide: {
    title: string;
    nextLevelNote: string;
    trialTitle: string;
    trialText: string;
    tableTitle: string;
    tableHead: [string, string];
    rows: { goal: string; level: string }[];
  };
  topBar: {
    paris: string;
    local: string;
    openNow: string;
    closedNow: string;
    opensAt: string;
    closesAt: string;
    today: string;
    tomorrow: string;
    hours: string;
    dayOff: string;
    timeLabel: string;
    timeZoneNote: string;
  };
  badge: string;
  banner: {
    title: string;
    text: string;
  };
  about: {
    heading: string;
    paragraphs: [string, string, string];
  };
  header: {
    menu: string;
    close: string;
  };
  pages: {
    programme: {
      title: string;
      intro: string;
      steps: { title: string; text: string }[];
      note: string;
    };
    teacher: {
      title: string;
      intro: string;
      approachTitle: string;
      approach: [string, string, string];
      credentialsTitle: string;
      credentialsText: string;
    };
  };
  booking: BookingCopy;
  levelPreview: {
    hint: string;
    play: string;
    playing: string;
    cta: string;
    samples: Record<LevelCode, { sentence: string; note: string }>;
  };
}

export const extra: Record<Locale, ExtraCopy> = {
  fr: {
    nav: {
      benefits: "Avantages",
      levels: "Niveaux",
      pricing: "Tarifs",
      faq: "Questions",
      contact: "Contact",
      programme: "Programme",
      teacher: "Professeur",
    },
    themeLabel: "Thème clair / sombre",
    levelGuide: {
      title: "Quel niveau vous faut-il ?",
      nextLevelNote: "Le temps pour passer au niveau suivant dépend de vos objectifs, de votre rythme et du temps de pratique. Nous le définissons ensemble.",
      trialTitle: "Cours d'essai",
      trialText: "Lors du premier cours, nous parlons de vos objectifs, nous évaluons votre niveau et nous pratiquons ensemble. La durée est confirmée lors de la réservation.",
      tableTitle: "Quel niveau selon votre objectif ?",
      tableHead: ["Objectif", "Niveau conseillé"],
      rows: [
      { goal: "Voyage et vie quotidienne", level: "A2" },
      { goal: "Travail et échanges réguliers", level: "B1" },
      { goal: "Études dans une université francophone", level: "B2" },
      { goal: "Diplôme DELF B2 ou DALF C1", level: "B2 à C1" },
      ],
    },
    replyCard: { label: "Réservation en ligne", title: "Réponse dans la journée" },
    topBar: {
      paris: "Paris",
      local: "Mon heure",
      openNow: "Ouvert",
      closedNow: "Fermé",
      opensAt: "ouvre {day} à {time}",
      closesAt: "ferme à {time}",
      today: "aujourd'hui",
      tomorrow: "demain",
      hours: "Horaires",
      dayOff: "Fermé",
      timeLabel: "Fuseau horaire",
      timeZoneNote: "Horaires en heure de Paris",
    },
    badge: "Plus de 50 élèves accompagnés à Paris et en ligne",
    banner: {
      title: "Inscriptions ouvertes",
      text: "Cours d'essai gratuit pour tous les niveaux. Date de la prochaine rentrée : à confirmer.",
    },
    about: {
      heading: "Un accompagnement personnalisé à Paris",
      paragraphs: [
        "Les cours s'adressent aux adultes et aux étudiants qui veulent parler français avec aisance, au quotidien comme au travail.",
        "Chaque programme part de vos besoins : conversation, grammaire, prononciation ou préparation à un examen.",
        "Les séances sont structurées et bienveillantes, avec un suivi régulier de vos progrès.",
      ],
    },
    header: { menu: "Menu", close: "Fermer" },
    pages: {
      programme: {
        title: "Le programme de cours",
        intro: "Un parcours clair, étape par étape, adapté à votre niveau et à vos objectifs.",
        steps: [
          { title: "Diagnostic", text: "Un premier échange pour situer votre niveau et définir vos objectifs." },
          { title: "Cours d'essai", text: "Une séance pour découvrir la méthode et vérifier que le rythme vous convient." },
          { title: "Cours réguliers", text: "Des séances régulières : conversation, grammaire, prononciation, selon vos besoins." },
          { title: "Bilans intermédiaires", text: "Un point d'étape pour mesurer vos progrès et ajuster le programme." },
          { title: "Objectif atteint", text: "Préparation à un examen ou niveau de conversation visé, avec un bilan final." },
        ],
        note: "La durée de chaque étape dépend de vos objectifs et de votre rythme. Les délais précis seront confirmés lors du diagnostic.",
      },
      teacher: {
        title: "Votre professeur",
        intro: "Présentation du professeur : parcours, méthode et approche pédagogique.",
        approachTitle: "Approche pédagogique",
        approach: [
          "Chaque cours part de vos besoins réels : travail, études, vie quotidienne.",
          "Les erreurs sont corrigées avec bienveillance, avec des explications claires.",
          "Vous repartez avec des exercices simples à faire entre les séances.",
        ],
        credentialsTitle: "Formation et expérience",
        credentialsText: "Diplômes et expérience professionnelle seront ajoutés ici avant le lancement.",
      },
    },
    booking: {
      trigger: "Réserver un cours",
      title: "Réserver votre cours de français",
      intro: "Remplissez le formulaire : votre messagerie s'ouvrira avec le message prérempli, à envoyer à mon adresse.",
      format: "Formule souhaitée",
      formatTrial: "Cours d'essai",
      formatLesson: "Cours particulier",
      formatPackage: "Carnet de cours (à discuter)",
      level: "Niveau estimé",
      mode: "Format du cours",
      modeOnsite: "En présentiel à Paris",
      modeOnline: "En ligne (visioconférence)",
      slot: "Créneau souhaité",
      slotPlaceholder: "Ex. : mardi après-midi",
      name: "Votre nom",
      email: "Votre e-mail",
      notes: "Vos objectifs",
      notesPlaceholder: "Ex. : conversation, préparation DELF B2…",
      submit: "Préparer le message",
      cancel: "Annuler",
      close: "Fermer",
      subject: "Demande de cours de français",
      bodyIntro: "Bonjour, je souhaite réserver un cours :",
    },
    levelPreview: {
      hint: "Cliquez sur un niveau pour voir un exemple de phrase.",
      play: "Écouter la prononciation",
      playing: "Lecture…",
      cta: "Cours d'essai",
      samples: {
        A1: { sentence: "Bonjour, je voudrais un café, s'il vous plaît.", note: "Formule de politesse indispensable dans un café." },
        A2: { sentence: "Hier, nous sommes allés au marché du quartier.", note: "Le passé composé avec « être » pour les verbes de mouvement." },
        B1: { sentence: "Je pense qu'il faut prendre le temps de bien réfléchir.", note: "Une opinion nuancée avec « il faut » suivi de l'infinitif." },
        B2: { sentence: "Bien que la ville soit chère, on y trouve beaucoup d'opportunités.", note: "Le subjonctif après « bien que » pour nuancer un propos." },
        C1: { sentence: "Il convient de relativiser ces conclusions un peu hâtives.", note: "Registre soutenu, adapté aux écrits académiques." },
        C2: { sentence: "Cette analyse met en lumière les contradictions sous-jacentes du débat.", note: "Précision lexicale de niveau maîtrise." },
      },
    },
  },
  en: {
    nav: {
      benefits: "Benefits",
      levels: "Levels",
      pricing: "Pricing",
      faq: "FAQ",
      contact: "Contact",
      programme: "Programme",
      teacher: "Teacher",
    },
    themeLabel: "Light / dark theme",
    levelGuide: {
      title: "Which level do you need?",
      nextLevelNote: "How long it takes to move to the next level depends on your goals, your pace and how much you practise. We agree on it together.",
      trialTitle: "Trial lesson",
      trialText: "In the first lesson we talk about your goals, check your level and practise together. The duration is confirmed when you book.",
      tableTitle: "Which level fits your goal?",
      tableHead: ["Goal", "Suggested level"],
      rows: [
      { goal: "Travel and daily life", level: "A2" },
      { goal: "Work and regular communication", level: "B1" },
      { goal: "Studying at a French-speaking university", level: "B2" },
      { goal: "DELF B2 or DALF C1 exam", level: "B2 to C1" },
      ],
    },
    replyCard: { label: "Book online", title: "We reply within the day" },
    topBar: {
      paris: "Paris",
      local: "My time",
      openNow: "Open",
      closedNow: "Closed",
      opensAt: "opens {day} at {time}",
      closesAt: "closes at {time}",
      today: "today",
      tomorrow: "tomorrow",
      hours: "Hours",
      dayOff: "Closed",
      timeLabel: "Time zone",
      timeZoneNote: "Hours in Paris time",
    },
    badge: "Over 50 students coached in Paris & online",
    banner: {
      title: "Enrolment open",
      text: "Free trial lesson for all levels. Next session start date: to be confirmed.",
    },
    about: {
      heading: "Personalised teaching in Paris",
      paragraphs: [
        "Lessons are for adults and students who want to speak French with confidence, in daily life and at work.",
        "Each programme starts from your needs: conversation, grammar, pronunciation or exam preparation.",
        "Sessions are structured and supportive, with regular follow-up on your progress.",
      ],
    },
    header: { menu: "Menu", close: "Close" },
    pages: {
      programme: {
        title: "The course programme",
        intro: "A clear path, step by step, adapted to your level and your goals.",
        steps: [
          { title: "Assessment", text: "A first conversation to place your level and define your goals." },
          { title: "Trial lesson", text: "One session to discover the method and check that the pace suits you." },
          { title: "Regular lessons", text: "Regular sessions: conversation, grammar and pronunciation, according to your needs." },
          { title: "Progress reviews", text: "Check-in points to measure your progress and adjust the programme." },
          { title: "Goal reached", text: "Preparation for an exam or the conversation level you aim for, with a final review." },
        ],
        note: "The length of each step depends on your goals and pace. Exact timing will be confirmed at the assessment.",
      },
      teacher: {
        title: "Your teacher",
        intro: "About the teacher: background, method and teaching approach.",
        approachTitle: "Teaching approach",
        approach: [
          "Every lesson starts from your real needs: work, studies, everyday life.",
          "Mistakes are corrected kindly, with clear explanations.",
          "You leave with simple exercises to practise between sessions.",
        ],
        credentialsTitle: "Training and experience",
        credentialsText: "Diplomas and professional experience will be added here before launch.",
      },
    },
    booking: {
      trigger: "Book a lesson",
      title: "Book your French lesson",
      intro: "Fill in the form: your email app will open with a pre-filled message to send to me.",
      format: "Lesson type",
      formatTrial: "Trial lesson",
      formatLesson: "Private lesson",
      formatPackage: "Lesson package (to discuss)",
      level: "Estimated level",
      mode: "Format",
      modeOnsite: "In person in Paris",
      modeOnline: "Online (video call)",
      slot: "Preferred time",
      slotPlaceholder: "e.g. Tuesday afternoon",
      name: "Your name",
      email: "Your email",
      notes: "Your goals",
      notesPlaceholder: "e.g. conversation, DELF B2 preparation…",
      submit: "Prepare the message",
      cancel: "Cancel",
      close: "Close",
      subject: "French lesson request",
      bodyIntro: "Hello, I would like to book a lesson:",
    },
    levelPreview: {
      hint: "Click a level to see an example sentence.",
      play: "Listen to pronunciation",
      playing: "Playing…",
      cta: "Trial lesson",
      samples: {
        A1: { sentence: "Bonjour, je voudrais un café, s'il vous plaît.", note: "An essential polite formula in a café." },
        A2: { sentence: "Hier, nous sommes allés au marché du quartier.", note: "Passé composé with « être » for verbs of movement." },
        B1: { sentence: "Je pense qu'il faut prendre le temps de bien réfléchir.", note: "A nuanced opinion with « il faut » followed by the infinitive." },
        B2: { sentence: "Bien que la ville soit chère, on y trouve beaucoup d'opportunités.", note: "The subjunctive after « bien que » to qualify a statement." },
        C1: { sentence: "Il convient de relativiser ces conclusions un peu hâtives.", note: "Formal register, suited to academic writing." },
        C2: { sentence: "Cette analyse met en lumière les contradictions sous-jacentes du débat.", note: "Lexical precision at mastery level." },
      },
    },
  },
  ru: {
    nav: {
      benefits: "Преимущества",
      levels: "Уровни",
      pricing: "Стоимость",
      faq: "Вопросы",
      contact: "Контакты",
      programme: "Программа",
      teacher: "Преподаватель",
    },
    themeLabel: "Светлая / тёмная тема",
    levelGuide: {
      title: "Какой уровень вам нужен?",
      nextLevelNote: "Срок перехода на следующий уровень зависит от целей, темпа и объёма практики. Мы согласуем его вместе.",
      trialTitle: "Пробный урок",
      trialText: "На первом занятии мы обсуждаем ваши цели, определяем уровень и практикуемся вместе. Длительность уточняется при записи.",
      tableTitle: "Какой уровень подходит вашей цели?",
      tableHead: ["Цель", "Рекомендуемый уровень"],
      rows: [
      { goal: "Путешествия и повседневная жизнь", level: "A2" },
      { goal: "Работа и регулярное общение", level: "B1" },
      { goal: "Учёба в франкоязычном вузе", level: "B2" },
      { goal: "Экзамен DELF B2 или DALF C1", level: "B2–C1" },
      ],
    },
    replyCard: { label: "Запись онлайн", title: "Ответим в течение дня" },
    topBar: {
      paris: "Париж",
      local: "Мое время",
      openNow: "Сейчас открыто",
      closedNow: "Сейчас закрыто",
      opensAt: "откроется {day} в {time}",
      closesAt: "закроется в {time}",
      today: "сегодня",
      tomorrow: "завтра",
      hours: "Часы работы",
      dayOff: "Выходной",
      timeLabel: "Часовой пояс",
      timeZoneNote: "Часы указаны по времени Парижа",
    },
    badge: "Более 50 учеников в Париже и онлайн",
    banner: {
      title: "Запись открыта",
      text: "Пробный урок бесплатно для любого уровня. Дата следующего набора: уточняется.",
    },
    about: {
      heading: "Индивидуальный подход в Париже",
      paragraphs: [
        "Занятия для взрослых и студентов, которые хотят свободно говорить по-французски в быту и на работе.",
        "Каждая программа строится на ваших задачах: разговорная практика, грамматика, произношение или подготовка к экзамену.",
        "Занятия структурированы и доброжелательны, с регулярной оценкой ваших успехов.",
      ],
    },
    header: { menu: "Меню", close: "Закрыть" },
    pages: {
      programme: {
        title: "Программа занятий",
        intro: "Понятный путь по шагам, подстроенный под ваш уровень и цели.",
        steps: [
          { title: "Диагностика", text: "Первый разговор, чтобы определить ваш уровень и цели." },
          { title: "Пробный урок", text: "Одно занятие, чтобы познакомиться с методом и проверить темп." },
          { title: "Регулярные занятия", text: "Регулярные уроки: разговорная практика, грамматика, произношение — по вашим задачам." },
          { title: "Промежуточные проверки", text: "Контрольные точки, чтобы оценить прогресс и скорректировать программу." },
          { title: "Цель достигнута", text: "Подготовка к экзамену или к нужному уровню общения, с итоговой проверкой." },
        ],
        note: "Длительность каждого этапа зависит от целей и темпа. Точные сроки уточняются на диагностике.",
      },
      teacher: {
        title: "Ваш преподаватель",
        intro: "О преподавателе: опыт, методика и подход к обучению.",
        approachTitle: "Подход к обучению",
        approach: [
          "Каждое занятие начинается с ваших реальных задач: работа, учёба, повседневная жизнь.",
          "Ошибки исправляются доброжелательно, с понятными объяснениями.",
          "Вы получаете простые упражнения для практики между занятиями.",
        ],
        credentialsTitle: "Образование и опыт",
        credentialsText: "Дипломы и профессиональный опыт будут добавлены сюда до запуска.",
      },
    },
    booking: {
      trigger: "Записаться на урок",
      title: "Запись на урок французского",
      intro: "Заполните форму: откроется почта с готовым письмом, которое останется отправить мне.",
      format: "Формат занятия",
      formatTrial: "Пробный урок",
      formatLesson: "Индивидуальный урок",
      formatPackage: "Пакет уроков (обсудим)",
      level: "Примерный уровень",
      mode: "Формат занятий",
      modeOnsite: "Очно в Париже",
      modeOnline: "Онлайн (видеозвонок)",
      slot: "Желаемое время",
      slotPlaceholder: "Например: вторник, после обеда",
      name: "Ваше имя",
      email: "Ваш e-mail",
      notes: "Ваши цели",
      notesPlaceholder: "Например: разговорная практика, подготовка к DELF B2…",
      submit: "Подготовить письмо",
      cancel: "Отмена",
      close: "Закрыть",
      subject: "Запрос на урок французского",
      bodyIntro: "Здравствуйте! Хочу записаться на урок:",
    },
    levelPreview: {
      hint: "Нажмите на уровень, чтобы увидеть пример фразы.",
      play: "Послушать произношение",
      playing: "Воспроизведение…",
      cta: "Пробный урок",
      samples: {
        A1: { sentence: "Bonjour, je voudrais un café, s'il vous plaît.", note: "Важная вежливая формула в кафе." },
        A2: { sentence: "Hier, nous sommes allés au marché du quartier.", note: "Passé composé с « être » для глаголов движения." },
        B1: { sentence: "Je pense qu'il faut prendre le temps de bien réfléchir.", note: "Взвешенное мнение: « il faut » и инфинитив." },
        B2: { sentence: "Bien que la ville soit chère, on y trouve beaucoup d'opportunités.", note: "Subjonctif после « bien que », чтобы смягчить утверждение." },
        C1: { sentence: "Il convient de relativiser ces conclusions un peu hâtives.", note: "Книжный стиль, подходит для академических текстов." },
        C2: { sentence: "Cette analyse met en lumière les contradictions sous-jacentes du débat.", note: "Лексическая точность уровня владения." },
      },
    },
  },
  uk: {
    nav: {
      benefits: "Переваги",
      levels: "Рівні",
      pricing: "Вартість",
      faq: "Питання",
      contact: "Контакти",
      programme: "Програма",
      teacher: "Викладач",
    },
    themeLabel: "Світла / темна тема",
    levelGuide: {
      title: "Який рівень вам потрібен?",
      nextLevelNote: "Час переходу на наступний рівень залежить від цілей, темпу і обсягу практики. Ми домовляємося про це разом.",
      trialTitle: "Пробний урок",
      trialText: "На першому занятті ми обговорюємо ваші цілі, визначаємо рівень і практикуємося разом. Тривалість уточнюється під час запису.",
      tableTitle: "Який рівень підходить вашій меті?",
      tableHead: ["Мета", "Рекомендований рівень"],
      rows: [
      { goal: "Подорожі та повсякденне життя", level: "A2" },
      { goal: "Робота і регулярне спілкування", level: "B1" },
      { goal: "Навчання у франкомовному виші", level: "B2" },
      { goal: "Іспит DELF B2 або DALF C1", level: "B2–C1" },
      ],
    },
    replyCard: { label: "Запис онлайн", title: "Відповімо протягом дня" },
    topBar: {
      paris: "Париж",
      local: "Мій час",
      openNow: "Зараз відкрито",
      closedNow: "Зараз зачинено",
      opensAt: "відкриється {day} о {time}",
      closesAt: "зачиниться о {time}",
      today: "сьогодні",
      tomorrow: "завтра",
      hours: "Години роботи",
      dayOff: "Вихідний",
      timeLabel: "Часовий пояс",
      timeZoneNote: "Години вказано за часом Парижа",
    },
    badge: "Понад 50 учнів у Парижі та онлайн",
    banner: {
      title: "Запис відкрито",
      text: "Пробний урок безкоштовно для будь-якого рівня. Дата наступного набору: уточнюється.",
    },
    about: {
      heading: "Індивідуальний підхід у Парижі",
      paragraphs: [
        "Заняття для дорослих і студентів, які хочуть вільно говорити французькою в побуті та на роботі.",
        "Кожна програма будується на ваших завданнях: розмовна практика, граматика, вимова або підготовка до іспиту.",
        "Заняття структуровані та доброзичливі, з регулярною оцінкою ваших успіхів.",
      ],
    },
    header: { menu: "Меню", close: "Закрити" },
    pages: {
      programme: {
        title: "Програма занять",
        intro: "Зрозумілий шлях крок за кроком, підлаштований під ваш рівень і цілі.",
        steps: [
          { title: "Діагностика", text: "Перша розмова, щоб визначити ваш рівень і цілі." },
          { title: "Пробний урок", text: "Одне заняття, щоб познайомитися з методом і перевірити темп." },
          { title: "Регулярні заняття", text: "Регулярні уроки: розмовна практика, граматика, вимова — за вашими завданнями." },
          { title: "Проміжні перевірки", text: "Контрольні точки, щоб оцінити прогрес і скоригувати програму." },
          { title: "Мету досягнуто", text: "Підготовка до іспиту або до потрібного рівня спілкування, з підсумковою перевіркою." },
        ],
        note: "Тривалість кожного етапу залежить від цілей і темпу. Точні строки уточнюються на діагностиці.",
      },
      teacher: {
        title: "Ваш викладач",
        intro: "Про викладача: досвід, методика та підхід до навчання.",
        approachTitle: "Підхід до навчання",
        approach: [
          "Кожне заняття починається з ваших реальних завдань: робота, навчання, повсякденне життя.",
          "Помилки виправляються доброзичливо, з зрозумілими поясненнями.",
          "Ви отримуєте прості вправи для практики між заняттями.",
        ],
        credentialsTitle: "Освіта і досвід",
        credentialsText: "Дипломи та професійний досвід будуть додані сюди до запуску.",
      },
    },
    booking: {
      trigger: "Записатися на урок",
      title: "Запис на урок французької",
      intro: "Заповніть форму: відкриється пошта з готовим листом, який залишиться лише надіслати мені.",
      format: "Формат заняття",
      formatTrial: "Пробний урок",
      formatLesson: "Індивідуальне заняття",
      formatPackage: "Пакет занять (обговоримо)",
      level: "Орієнтовний рівень",
      mode: "Формат занять",
      modeOnsite: "Офлайн у Парижі",
      modeOnline: "Онлайн (відеодзвінок)",
      slot: "Бажаний час",
      slotPlaceholder: "Наприклад: вівторок, після обіду",
      name: "Ваше ім'я",
      email: "Ваш e-mail",
      notes: "Ваші цілі",
      notesPlaceholder: "Наприклад: розмовна практика, підготовка до DELF B2…",
      submit: "Підготувати лист",
      cancel: "Скасувати",
      close: "Закрити",
      subject: "Запит на урок французької",
      bodyIntro: "Вітаю! Хочу записатися на урок:",
    },
    levelPreview: {
      hint: "Натисніть на рівень, щоб побачити приклад фрази.",
      play: "Послухати вимову",
      playing: "Відтворення…",
      cta: "Пробний урок",
      samples: {
        A1: { sentence: "Bonjour, je voudrais un café, s'il vous plaît.", note: "Важлива ввічлива формула в кав'ярні." },
        A2: { sentence: "Hier, nous sommes allés au marché du quartier.", note: "Passé composé з « être » для дієслів руху." },
        B1: { sentence: "Je pense qu'il faut prendre le temps de bien réfléchir.", note: "Зважена думка: « il faut » і інфінітив." },
        B2: { sentence: "Bien que la ville soit chère, on y trouve beaucoup d'opportunités.", note: "Subjonctif після « bien que », щоб пом'якшити твердження." },
        C1: { sentence: "Il convient de relativiser ces conclusions un peu hâtives.", note: "Книжний стиль, підходить для академічних текстів." },
        C2: { sentence: "Cette analyse met en lumière les contradictions sous-jacentes du débat.", note: "Лексична точність рівня володіння." },
      },
    },
  },
};
