/* ═══════════════════════════════════════════════
   Notemia Main JS: i18n, animations, nav
   ═══════════════════════════════════════════════ */

// ── i18n translations ──
const T = {

  // ── Meta ──────────────────────────────────────
  meta_title: {
    ru: "Notemia apps — приложения для психологов",
    en: "Notemia apps — apps for psychologists"
  },

  // ── Nav ───────────────────────────────────────
  nav_apps:       { ru: "Приложения",  en: "Apps" },
  nav_audience:   { ru: "Для кого",   en: "For Whom" },
  nav_principles: { ru: "Принципы",   en: "Principles" },
  nav_support:    { ru: "Поддержка",  en: "Support" },
  nav_privacy:    { ru: "Приватность", en: "Privacy" },

  // ── Hero ──────────────────────────────────────
  hero_badge:   { ru: "Приложения для iPhone, iPad и Mac", en: "Apps for iPhone, iPad and Mac" },
  hero_title_1: { ru: "Инструменты для",              en: "Tools for" },
  hero_title_2: {
    ru: "психологов",
    en: "psychologists"
  },
  hero_sub: {
    ru: "Начало практики для психолога — уязвимый этап профессии: знаний и ответственности уже много, а внутренней опоры ещё мало.<br><br>Здесь вы найдете удобные приложения, которые структурируют ваши знания, помогут развивать практические навыки, готовиться к сессиям, осмыслять свою работу. Это сжатые и структурированные базы знаний по основным модальностям.<br><br>Цель — помочь молодому специалисту перейти от тревоги первых сессий к устойчивой и зрелой практике.",
    en: "The start of practice is a vulnerable stage of the profession: knowledge and responsibility are already plenty, but inner support is still scarce.<br><br>Here you'll find convenient apps that structure your knowledge, help develop practical skills, prepare for sessions and reflect on your work. Compact, structured knowledge bases for core modalities.<br><br>The goal is to help the young professional move from the anxiety of early sessions to stable, mature practice."
  },
  hero_cta:         { ru: "Смотреть приложения",       en: "View Apps" },
  stat_apps:        { ru: "приложений",                 en: "apps" },
  stat_books:       { ru: "книг и статей",              en: "books & articles" },

  // ── Apps section ──────────────────────────────
  apps_title: {
    ru: "Выберите направление",
    en: "Choose Your Direction"
  },

  // ── Domain dividers ───────────────────────────
  domain_k:          { ru: "Направление",                    en: "Domain" },
  domain_psych:      { ru: "Психология",                     en: "Psychology" },
  domain_psych_sub:  { ru: "Для психологов и их клиентов",    en: "For psychologists and their clients" },

  // ── Group headers ─────────────────────────────
  group_pro_label:    { ru: "Для психологов",                    en: "For Psychologists" },
  group_pro_title:    { ru: "Профессиональный рост и рефлексия", en: "Professional Growth & Reflection" },
  group_pro_count: {
    ru: "4 приложения",
    en: "4 apps"
  },

  // ── Becoming Analyst / Психоанализ мастерская ──────────────────────────
  analyst_name:    { ru: "Психоанализ мастерская", en: "Psychoanalysis Mastery" },
  analyst_badge:   { ru: "Психоанализ", en: "Psychoanalysis" },
  analyst_tagline: {
    ru: "Навигатор по психоанализу. Структурированная база понятий, сценариев и практик для системного понимания метода.",
    en: "Navigator for Psychoanalysis. Structured database of concepts, scenarios and practices for systemic understanding of the method."
  },
  analyst_desc: {
    ru: "Учебно-справочный навигатор: концепции, клинические сценарии, ключевые способности, рекомендуемые книги. Подготовка к сессии и рефлексия после. Дневник аналитика. Не заменяет обучение, личную терапию и супервизию.",
    en: "Educational reference navigator: concepts, clinical scenarios, core capabilities, recommended books. Session preparation and post-session reflection. Analyst journal. Does not replace training, personal therapy and supervision."
  },
  analyst_f1: { ru: "Концепции",       en: "Concepts" },
  analyst_f2: { ru: "Сценарии",        en: "Scenarios" },
  analyst_f3: { ru: "До/после сессии", en: "Pre/post session" },
  analyst_f4: { ru: "Дневник",         en: "Journal" },

  // ── Becoming CBT / КПТ мастерская ────────────────────
  cbt_name:     { ru: "КПТ мастерская", en: "CBT Mastery" },
  cbt_badge:    { ru: "КПТ", en: "CBT" },
  cbt_tagline: {
    ru: "Навигатор по КПТ. Структурированная база понятий, сценариев и практик для системного понимания метода.",
    en: "Navigator for CBT. Structured database of concepts, scenarios and practices for systemic understanding of the method."
  },
  cbt_desc: {
    ru: "Учебно-справочный навигатор: 30 концепций когнитивной модели, 80 клинических виньеток, 10 протоколов, тренажёр искажений. Формулировка случая, запись мыслей, поведенческие эксперименты. Не заменяет обучение, личную терапию и супервизию.",
    en: "Educational reference navigator: 30 cognitive model concepts, 80 clinical vignettes, 10 protocols, distortion trainer. Case formulation, thought record, behavioral experiments. Does not replace training, personal therapy and supervision."
  },
  cbt_f1: { ru: "80 виньеток",         en: "80 vignettes" },
  cbt_f2: { ru: "10 протоколов",       en: "10 protocols" },
  cbt_f3: { ru: "Формулировка случая", en: "Case Formulation" },
  cbt_f4: { ru: "Тренажёр искажений",  en: "Distortion Trainer" },

  // ── Becoming Gestaltist / Гештальт мастерская ───────────────────────
  gestaltist_name:    { ru: "Гештальт мастерская", en: "Gestalt Mastery" },
  gestaltist_badge:   { ru: "Гештальт", en: "Gestalt" },
  gestaltist_tagline: {
    ru: "Навигатор по гештальт-терапии. Структурированная база понятий, сценариев и практик для системного понимания метода.",
    en: "Navigator for Gestalt therapy. Structured database of concepts, scenarios and practices for systemic understanding of the method."
  },
  gestaltist_desc: {
    ru: "Учебно-справочный навигатор: 22 концепции (граница контакта, цикл контакта, прерывания, диалог Я-Ты), 19 сценариев, 26 книг. Подготовка присутствия, дневник сессии. Не заменяет обучение, личную терапию и супервизию.",
    en: "Educational reference navigator: 22 concepts (contact boundary, contact cycle, interruptions, I-Thou dialogue), 19 scenarios, 26 books. Presence preparation, session journal. Does not replace training, personal therapy and supervision."
  },
  gestaltist_f1: { ru: "22 концепции",  en: "22 concepts" },
  gestaltist_f2: { ru: "19 сценариев",  en: "19 scenarios" },
  gestaltist_f3: { ru: "26 книг",       en: "26 books" },
  gestaltist_f4: { ru: "Дневник сессии", en: "Session Journal" },

  // ── ТА мастерская / TA Mastery ───────────────────────
  ta_name:     { ru: "ТА мастерская", en: "TA Mastery" },
  ta_badge:    { ru: "Транзакционный анализ", en: "Transactional Analysis" },
  ta_tagline: {
    ru: "Навигатор по транзакционному анализу. Структурированная база понятий, сценариев и практик для системного понимания метода.",
    en: "Navigator for Transactional Analysis. Structured database of concepts, scenarios and practices for systemic understanding of the method."
  },
  ta_desc: {
    ru: "Учебно-справочный навигатор: концепции ТА, сценарии, способности, рекомендуемые книги. Подготовка к сессии и рефлексия. Не заменяет обучение, личную терапию и супервизию.",
    en: "Educational reference navigator: TA concepts, scenarios, capabilities, recommended books. Session preparation and reflection. Does not replace training, personal therapy and supervision."
  },
  ta_f1: { ru: "Концепции ТА", en: "TA Concepts" },
  ta_f2: { ru: "Сценарии",     en: "Scenarios" },
  ta_f3: { ru: "Способности",  en: "Capabilities" },
  ta_f4: { ru: "Книги",        en: "Books" },

  cta_appstore: { ru: "App Store", en: "App Store" },

  // ── Audience ──────────────────────────────────
  audience_label: { ru: "Аудитория",              en: "Audience" },
  audience_title: { ru: "Для кого это создано",   en: "Who It's For" },

  aud_student_t: { ru: "Студенты и начинающие", en: "Students & Beginners" },
  aud_student_d: {
    ru: "Гештальт мастерская, КПТ мастерская, ТА мастерская и Психоанализ мастерская помогут войти в профессию через концепции и клинические сценарии.",
    en: "Gestalt Mastery, CBT Mastery, TA Mastery and Psychoanalysis Mastery help you enter the profession through concepts and clinical scenarios."
  },
  aud_pract_t: { ru: "Практикующие психологи", en: "Practicing Psychologists" },
  aud_pract_d: {
    ru: "Инструменты для каждого направления: КПТ, гештальт, психоанализ, транзакционный анализ. Помогают готовиться к сессиям и осмыслять работу после них.",
    en: "Tools for every modality: CBT, Gestalt, psychoanalysis, transactional analysis. They help you prepare for sessions and reflect on them afterwards."
  },
  aud_analyst_t: { ru: "Аналитики и супервизоры", en: "Analysts & Supervisors" },
  aud_analyst_d: {
    ru: "Психоанализ мастерская — навигатор для рефлексии и роста. Полезно рекомендовать супервизируемым для самостоятельной работы между встречами.",
    en: "Psychoanalysis Mastery — a navigator for reflection and growth. Useful to recommend to supervisees for independent work between sessions."
  },

  // ── Principles ────────────────────────────────
  princ_label: { ru: "Принципы",                     en: "Principles" },
  princ_title: { ru: "Что объединяет все приложения", en: "What All Apps Share" },

  princ_1_t: { ru: "Доказательная база",   en: "Evidence-Based" },
  princ_1_d: {
    ru: "Контент основан на рецензируемых исследованиях и работах ведущих учёных.",
    en: "Content based on peer-reviewed research and leading scientists' work."
  },
  princ_2_t: { ru: "Полная приватность",   en: "Complete Privacy" },
  princ_2_d: {
    ru: "Все данные хранятся только на устройстве. Без аккаунтов, без трекинга, без передачи третьим лицам. Ваши мысли — только ваши.",
    en: "All data stored on device only. No accounts, no tracking, no third-party sharing. Your thoughts are yours alone."
  },
  princ_3_t: { ru: "Работает офлайн",      en: "Works Offline" },
  princ_3_d: {
    ru: "Весь контент встроен в приложения. Интернет не нужен — работайте в самолёте, на даче, где угодно.",
    en: "All content is bundled in the apps. No internet needed — work on a plane, at the cottage, anywhere."
  },
  princ_4_t: { ru: "Не заменяет специалиста", en: "Not a Replacement" },
  princ_4_d: {
    ru: "Приложения — инструменты для обучения и самопомощи, не замена терапии и супервизии. В случае кризиса — всегда к специалисту.",
    en: "These are learning and self-help tools, not replacements for therapy and supervision. In a crisis — always contact a professional."
  },

  // ── CTA ───────────────────────────────────────
  cta_title: { ru: "Начните с того, что ближе", en: "Start With What's Closest" },
  cta_sub: {
    ru: "Выберите приложение, которое решает вашу задачу прямо сейчас.",
    en: "Choose the app that addresses your need right now."
  },
  cta_action: { ru: "К приложениям", en: "Go to Apps" },

  // ── Disclaimer ────────────────────────────────
  disclaimer_text: {
    ru: "Все приложения являются образовательными и справочными инструментами. Они не являются медицинскими изделиями и не предназначены для диагностики, лечения или принятия клинических решений. В ситуациях кризиса или риска обращайтесь к квалифицированному специалисту.",
    en: "All apps are educational and reference tools. They are not medical devices and are not intended for diagnosis, treatment, or clinical decision-making. In crisis or risk situations, contact a qualified professional."
  },

  // ── Footer ────────────────────────────────────
  footer_apps_h:    { ru: "Приложения",                          en: "Apps" },
  footer_links_h:   { ru: "Ссылки",                             en: "Links" },
  footer_contact_h: { ru: "Контакт",                            en: "Contact" },
  footer_desc: {
    ru: "Приложения для психологов",
    en: "Apps for psychologists"
  },
  footer_copy:      { ru: "© 2026 Notemia apps. Все права защищены.", en: "© 2026 Notemia apps. All rights reserved." },

  // ── Support and privacy pages (legal text: keep in step with i18n/*.json) ──
  privacy_title: {
    ru: "Notemia apps: политика конфиденциальности",
    en: "Notemia apps: Privacy Policy"
  },
  privacy_sub: {
    ru: "Действует с 15 декабря 2026 года",
    en: "Effective December 15, 2026"
  },
  priv_intro: {
    ru: "Эта политика действует для приложений Гештальт мастерская, КПТ мастерская, ТА мастерская и Психоанализ мастерская.",
    en: "This policy covers the apps Gestalt Mastery, CBT Mastery, TA Mastery and Psychoanalysis Mastery."
  },
  priv_kind: {
    ru: "Мастерские — учебные справочники по методу, как книга с практикой: понятия, клинические сценарии, книги и упражнения встроены в приложение и работают без интернета. Записи вести не обязательно. Если хотите, можно вести дневник и заметки к понятиям, а в КПТ, ТА и Психоанализ мастерских — разбирать случаи под условным кодом и готовиться к супервизии.",
    en: "The Mastery apps are study references for a method, like a book with exercises: concepts, clinical scenarios, books and practices are built into the app and work offline. You don't have to write anything. If you want, you can keep a journal and notes on concepts, and in CBT, TA and Psychoanalysis Mastery you can also work through cases under a code name and prepare for supervision."
  },
  priv_app_t: {
    ru: "Данные в приложениях",
    en: "Data in the apps"
  },
  priv_app_1: {
    ru: "В приложениях нет аккаунта, рекламы, аналитики и отслеживания, а у разработчика нет серверов. Всё, что вы вводите, остаётся на вашем устройстве и никогда не отправляется автоматически ни разработчику, ни кому-либо ещё. Приложения также хранят на устройстве ваши настройки, например язык и то, когда попросить оценку.",
    en: "The apps have no account, no ads, no analytics and no tracking, and the developer has no servers. What you enter stays on your device and is never sent automatically to the developer or anyone else. The apps also keep your settings on the device, for example the language and when to ask for a rating."
  },
  priv_app_2: {
    ru: "Ваш дневник, заметки, случаи и прогресс хранятся только в приложении и не попадают в резервные копии устройства, поэтому будут потеряны, если удалить приложение или потерять устройство. На iPhone и iPad они зашифрованы, пока устройство заблокировано. Диктовка распознаётся на устройстве, аудио не сохраняется. Приложение можно заблокировать с помощью Face ID, Touch ID или код-пароля.",
    en: "Your journal, notes, cases and progress are stored only in the app and left out of device backups, so they are lost if you delete the app or lose the device. On iPhone and iPad they are encrypted while the device is locked. Dictation is recognized on the device, and the audio is not kept. You can lock the app with Face ID, Touch ID or your passcode."
  },
  priv_out_t: {
    ru: "Когда данные покидают устройство",
    en: "When data leaves your device"
  },
  priv_out_1: {
    ru: "Только когда вы делаете это сами. Если вы экспортируете PDF для супервизии (в КПТ, ТА и Психоанализ мастерских) или делитесь им, он попадает туда, куда вы его отправили, без шифрования. Если вы нажмёте на ссылку для поиска книги или понятия, в браузере откроется Google, и будет действовать политика конфиденциальности Google.",
    en: "Only when you do it yourself. If you export or share a supervision PDF (in CBT, TA and Psychoanalysis Mastery), it goes where you send it, unencrypted. If you tap a link to search for a book or concept, Google opens in your browser, and Google's own policy applies."
  },
  priv_clients_t: {
    ru: "Записи о клиентах",
    en: "Notes about clients"
  },
  priv_clients_1: {
    ru: "Если вы пишете о клиентах, ответственность за эти данные несёте вы (в ЕС и Великобритании вы — их контролёр по GDPR). Разработчик их никогда не получает. Используйте коды вместо имён, не записывайте подробности, по которым можно установить личность, и соблюдайте закон и правила своей профессии. Записи о психическом здоровье человека относятся к данным о здоровье — особой категории по ст. 9 GDPR.",
    en: "If you write about clients, you are responsible for that data (in the EU and UK you are its controller under the GDPR). The developer never receives it. Use codes instead of names, leave out details that could identify a person, and follow the law and your professional rules. Notes about a person's mental health are health data, a special category under Art. 9 of the GDPR."
  },
  priv_dev_t: {
    ru: "Какие данные получает разработчик",
    en: "Data the developer receives"
  },
  priv_dev_email: {
    ru: "<strong>Письма в поддержку.</strong> Если вы пишете нам, мы получаем ваш адрес электронной почты и письмо и используем их только для ответа (ст. 6(1)(b) и (f) GDPR). Мы храним их только столько, сколько нужно для работы с вашим обращением, и вы в любой момент можете попросить их удалить. Почту хранит Google (Gmail; США, в рамках EU–US Data Privacy Framework). Пожалуйста, не присылайте данные клиентов и свои записи.",
    en: "<strong>Support email.</strong> If you write to us, we receive your email address and message and use them only to reply (GDPR Art. 6(1)(b) and (f)). We keep them only as long as needed to handle your request, and you can ask us to delete them at any time. Mail is stored by Google (Gmail; USA, under the EU–US Data Privacy Framework). Please don't send client data or your own records."
  },
  priv_dev_apple: {
    ru: "<strong>Apple.</strong> Покупки и запрос оценки обрабатывает Apple по своей политике конфиденциальности. Apple передаёт нам сведения о продажах, а если вы согласились делиться данными с разработчиками, то и отчёты о сбоях и статистику использования; мы используем их только для исправления и улучшения приложений. Основание — наш законный интерес в том, чтобы приложения работали без ошибок (ст. 6(1)(f) GDPR).",
    en: "<strong>Apple.</strong> Apple handles purchases and the rating prompt under its own policy. It gives us sales figures and, if you agreed to share them with developers, crash reports and usage statistics, which we use only to fix and improve the apps. The legal basis is our legitimate interest in keeping the apps working (GDPR Art. 6(1)(f))."
  },
  priv_dev_none: {
    ru: "Мы не продаём персональные данные, не передаём их для рекламы и не отслеживаем вас, поэтому не реагируем на сигнал Do Not Track. На этой странице нет файлов cookie, аналитики и сторонних шрифтов; она запоминает в браузере только выбранный язык. Приложения не предназначены для детей младше 16 лет, и мы сознательно не собираем их данные.",
    en: "We don't sell personal data or share it for advertising, and we don't track you, so we don't respond to Do Not Track signals. This page uses no cookies, analytics or third-party fonts; it remembers only your language choice in your browser. The apps are not directed at children under 16, and we don't knowingly collect their data."
  },
  priv_rights_t: {
    ru: "Ваши права",
    en: "Your rights"
  },
  priv_rights: {
    ru: "Вы можете запросить у нас доступ к своим данным, их исправление, удаление или выгрузку, а также возразить против их использования, написав на helpyoutofeel@gmail.com. Данные в приложениях есть только на вашем устройстве: удалите их в приложении или вместе с приложением. Вы также можете подать жалобу в орган по защите персональных данных своей страны.",
    en: "You can ask us to access, correct, delete or export your data, or object to its use, by emailing helpyoutofeel@gmail.com. Data in the apps is only on your device: delete it in the app or by deleting the app. You can also complain to the data-protection authority in your country."
  },
  priv_changes_t: {
    ru: "Изменения",
    en: "Changes"
  },
  priv_changes: {
    ru: "Перед любым изменением в том, как приложения обращаются с данными, мы обновим эту страницу и дату на ней.",
    en: "We will update this page and its date before any change in how the apps handle data."
  },
  priv_contact_t: {
    ru: "Контакты",
    en: "Contact"
  },
  developer_label: {
    ru: "Разработчик",
    en: "Developer"
  },
  support_title: {
    ru: "Notemia apps: поддержка",
    en: "Notemia apps: Support"
  },
  support_sub: {
    ru: "Обычно отвечаем в течение нескольких рабочих дней",
    en: "We usually reply within a few business days"
  },
  support_email_t: {
    ru: "Написать нам",
    en: "Contact us"
  },
  support_email_d: {
    ru: "Вопросы, ошибки, отзывы",
    en: "Questions, bugs, feedback"
  },
  support_email_btn: {
    ru: "Написать письмо",
    en: "Send email"
  },
  support_faq_t: {
    ru: "Частые вопросы",
    en: "Frequently asked questions"
  },
  support_faq_d: {
    ru: "Короткие ответы",
    en: "Quick answers"
  },
  support_bug_t: {
    ru: "Сообщить об ошибке",
    en: "Report a bug"
  },
  support_bug_d: {
    ru: "Укажите приложение и его версию, устройство и версию iOS или macOS",
    en: "Include the app name and version, your device and its iOS or macOS version"
  },
  support_bug_btn: {
    ru: "Сообщить",
    en: "Report"
  },
  support_noclient_t: {
    ru: "Пожалуйста, не присылайте данные клиентов",
    en: "Please don't send client data"
  },
  support_noclient_d: {
    ru: "Чтобы помочь вам, нам не нужны ваши заметки, случаи или записи. Опишите проблему или пришлите снимок экрана без личных данных.",
    en: "We don't need your notes, cases or records to help you. Describe the problem, or send a screenshot without personal details."
  },
  faq_q0: {
    ru: "Что это за приложения?",
    en: "What are these apps?"
  },
  faq_a0: {
    ru: "Учебные справочники по гештальту, КПТ, транзакционному анализу и психоанализу: понятия, клинические сценарии, книги и практики. Ими пользуются как книгой с упражнениями. Личные записи — по желанию.",
    en: "Study references for Gestalt, CBT, transactional analysis and psychoanalysis: concepts, clinical scenarios, books and practices. You use them like a book with exercises. Personal notes are optional."
  },
  faq_q1: {
    ru: "Приложения работают без интернета?",
    en: "Do the apps work offline?"
  },
  faq_a1: {
    ru: "Да. Всё содержимое встроено в приложение. Интернет нужен только для покупок в App Store и для ссылок, которые вы открываете.",
    en: "Yes. All content is built into each app. The internet is needed only for App Store purchases and for links you open."
  },
  faq_q2: {
    ru: "Нужен ли аккаунт?",
    en: "Do I need an account?"
  },
  faq_a2: {
    ru: "Нет. Аккаунта и регистрации нет, данные остаются на вашем устройстве. Подробнее в <a href=\"privacy.html\">политике конфиденциальности</a>.",
    en: "No. There is no account and no registration, and your data stays on your device. See the <a href=\"privacy.html\">Privacy Policy</a>."
  },
  faq_q6: {
    ru: "Перенесутся ли записи на новый iPhone?",
    en: "Will my notes move to a new iPhone?"
  },
  faq_a6: {
    ru: "Нет. Ради конфиденциальности заметки не попадают в резервные копии, поэтому остаются на этом устройстве и будут потеряны, если удалить приложение.",
    en: "No. To keep them private, notes are left out of backups, so they stay on this device and are lost if you delete the app."
  },
  faq_q7: {
    ru: "Как удалить свои данные?",
    en: "How do I delete my data?"
  },
  faq_a7: {
    ru: "В настройках приложения выберите «Удалить все данные». При удалении приложения тоже стирается всё, что оно хранило на устройстве.",
    en: "In the app's Settings, choose “Delete all data”. Deleting the app also removes everything it kept on the device."
  },
  faq_q8: {
    ru: "Покупки, восстановление и возврат",
    en: "Purchases, restore and refunds"
  },
  faq_a8: {
    ru: "ТА мастерская бесплатна, покупок в ней нет. Покупки проходят через Apple. Чтобы восстановить Pro, откройте в приложении экран покупки и восстановите покупки с тем же Аккаунтом Apple. Возвраты обрабатывает Apple: запрос можно отправить на <a href=\"https://reportaproblem.apple.com\">reportaproblem.apple.com</a>. Это не затрагивает ваших прав по законодательству вашей страны.",
    en: "TA Mastery is free and has no purchases. Purchases go through Apple. To restore a Pro upgrade, open the purchase screen in the app and restore purchases with the same Apple Account. Apple handles refunds: request one at <a href=\"https://reportaproblem.apple.com\">reportaproblem.apple.com</a>. This does not affect your rights under the law of your country."
  },
  faq_q3: {
    ru: "Это замена терапии?",
    en: "Is this a replacement for therapy?"
  },
  faq_a3: {
    ru: "Нет. Приложения — обучающие инструменты, они не заменяют терапию, супервизию или помощь специалиста. Если вам угрожает опасность, обратитесь в местные экстренные службы.",
    en: "No. The apps are educational tools and do not replace therapy, supervision or professional help. If you are in danger, contact your local emergency services."
  },
  faq_q5: {
    ru: "Какие устройства поддерживаются?",
    en: "Which devices are supported?"
  },
  faq_a5: {
    ru: "iPhone и iPad с iOS или iPadOS 17 или новее, а если в App Store есть версия для Mac, то и Mac с macOS 14 или новее.",
    en: "iPhone and iPad with iOS or iPadOS 17 or later and, where the App Store offers a Mac version, Mac with macOS 14 or later."
  },
  support_license: {
    ru: "Лицензия: <a href=\"https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\">стандартное лицензионное соглашение Apple</a>.",
    en: "License: <a href=\"https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\">Apple's Standard EULA</a>."
  }
};

// ── Language engine ────────────────────────────
const LANG_KEY = "notemia-lang";

function getStoredLang() {
  const stored = localStorage.getItem(LANG_KEY);
  if (stored === "ru" || stored === "en") return stored;
  const nav = navigator.language || "en";
  return nav.toLowerCase().startsWith("ru") ? "ru" : "en";
}

let currentLang = getStoredLang();

function setLang(lang) {
  if (lang !== "ru" && lang !== "en") return;
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang;
  applyTranslations();
  updateLangButtons();
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (T[key] && T[key][currentLang]) {
      if (el.tagName === "TITLE") {
        el.textContent = T[key][currentLang];
      } else {
        el.innerHTML = T[key][currentLang];
      }
    }
  });
  document.querySelectorAll("[data-i18n-href]").forEach(el => {
    const key = el.getAttribute("data-i18n-href");
    if (T[key] && T[key][currentLang]) el.href = T[key][currentLang];
  });
}

function updateLangButtons() {
  const page = (location.pathname.split("/").pop() || "index.html");
  document.querySelectorAll(".lang-select").forEach(sel => {
    sel.value = "/" + currentLang + "/" + page;
  });
}

// ── Scroll animations ──────────────────────────
function initAnimations() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".anim-in").forEach(el => observer.observe(el));
}

// ── Nav scroll effect ──────────────────────────
function initNavScroll() {
  const nav = document.getElementById("nav");
  if (!nav) return;
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle("nav--scrolled", window.scrollY > 20);
        ticking = false;
      });
      ticking = true;
    }
  });
}

// ── Mobile menu ───────────────────────────────
function initBurger() {
  const burger = document.getElementById("burger");
  const links = document.getElementById("navLinks");
  if (!burger || !links) return;
  burger.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll(".nav__link").forEach(link => {
    link.addEventListener("click", () => links.classList.remove("open"));
  });
}

// ── FAQ accordion ─────────────────────────────
function initFAQ() {
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(el => el.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });
}

// ── Smooth scroll ─────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

// ── Init ──────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const isStatic = document.documentElement.hasAttribute("data-static");
  if (!isStatic) setLang(currentLang);
  initAnimations();
  initNavScroll();
  initBurger();
  initFAQ();
  initSmoothScroll();

  document.querySelectorAll(".lang-select").forEach(sel => {
    sel.addEventListener("change", () => { location.href = sel.value; });
  });
});
