-- Initialize editable website texts for Neon (PostgreSQL)
-- Run this file in Neon SQL editor.

create table if not exists site_texts (
  id bigserial primary key,
  key text not null,
  locale text not null default 'ru',
  value text not null,
  updated_at timestamptz not null default now(),
  constraint site_texts_key_locale_unique unique (key, locale)
);

create index if not exists site_texts_locale_idx on site_texts (locale);

create table if not exists booking_requests (
  id text primary key,
  specialist_id text not null default '',
  date text not null,
  time text not null,
  name text not null,
  email text not null,
  phone text not null default '',
  description text not null default '',
  consent boolean not null default false,
  status text not null default 'new' check (status in ('new', 'in_progress', 'completed', 'cancelled')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'paid')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists booking_requests_created_at_idx on booking_requests (created_at desc);

insert into site_texts (key, locale, value)
values
  -- header
  ('header.brand', 'ru', 'АНТИНаркология'),
  ('header.nav.home', 'ru', 'Главная'),
  ('header.nav.about', 'ru', 'О нас'),
  ('header.nav.company', 'ru', 'О компании'),
  ('header.nav.offer', 'ru', 'Оферта'),
  ('header.nav.booking', 'ru', 'Запись'),
  ('header.nav.admin', 'ru', 'Админ'),
  ('header.cta.book', 'ru', 'Записаться'),

  -- footer
  ('footer.brand', 'ru', 'АНТИНаркология'),
  ('footer.disclaimer', 'ru', 'Информационно-консультационный проект. Не клиника и не медицинская услуга.'),
  ('footer.offer_link', 'ru', 'Договор-оферта'),
  ('footer.contacts.title', 'ru', 'Контакты'),
  ('footer.contacts.email', 'ru', 'info@antinarkologiya.ru'),
  ('footer.contacts.phone', 'ru', '+7 978 726 1058'),
  ('footer.faq.title', 'ru', 'FAQ'),
  ('footer.faq.q1', 'ru', 'Конфиденциально ли?'),
  ('footer.faq.a1', 'ru', 'Да. Анонимность и защита данных — приоритет.'),
  ('footer.faq.q2', 'ru', 'Что важно юридически?'),
  ('footer.faq.a2', 'ru', 'Проект не ставит диагноз и не назначает лечение.'),
  ('footer.copyright', 'ru', '© 2025 АНТИНаркология. Все права защищены.'),

  -- home: hero
  ('home.hero.badge', 'ru', 'Анонимно и без бюрократии'),
  ('home.hero.title', 'ru', 'АНТИНАРКОЛОГИЯ\nпрямая связь с экспертами'),
  ('home.hero.subtitle', 'ru', 'Конфиденциально, быстро, без очередей, регистратуры и документов.'),
  ('home.hero.description', 'ru', 'Мы не клиника и не медицинская организация. Проект создан пациентами для пациентов: информируем, объясняем и помогаем выбрать следующий шаг.'),
  ('home.hero.notice', 'ru', 'Важно: мы не ставим диагноз, не назначаем лечение и не выписываем рецепты. При необходимости направляем к лицензированным специалистам.'),
  ('home.hero.cta_primary', 'ru', 'Получить консультацию'),
  ('home.hero.cta_secondary', 'ru', 'Нужна помощь родственнику'),

  -- home: project section
  ('home.about.title', 'ru', 'О проекте'),
  ('home.about.subtitle', 'ru', '«АНТИНАРКОЛОГИЯ» — независимый информационно-консультационный проект. Мы помогаем сориентироваться и выйти на лицензированных специалистов.'),
  ('home.about.p1', 'ru', 'Мы не лечим и не ставим диагнозы. Наша задача — дать ясную информацию, снизить тревогу и помочь принять безопасное решение.'),
  ('home.about.p2', 'ru', 'Основные принципы: анонимность, отсутствие стигмы, доказательный подход, командная работа специалистов и уважительное отношение к каждому запросу.'),
  ('home.cards.anonymity.title', 'ru', 'Анонимность'),
  ('home.cards.anonymity.text', 'ru', 'Без постановки на учет и передачи данных'),
  ('home.cards.team.title', 'ru', 'Команда'),
  ('home.cards.team.text', 'ru', 'Врачи, психологи, юристы и консультанты'),
  ('home.cards.navigation.title', 'ru', 'Навигация'),
  ('home.cards.navigation.text', 'ru', 'Пошаговый маршрут: что делать дальше'),
  ('home.cards.no_stigma.title', 'ru', 'Без стигмы'),
  ('home.cards.no_stigma.text', 'ru', 'Уважительно и без осуждения'),

  -- home: audience
  ('home.audience.title', 'ru', 'Кому подходит'),
  ('home.audience.subtitle', 'ru', 'Если вы не понимаете, куда идти дальше — начните с консультации'),
  ('home.audience.card1.title', 'ru', 'Нужна анонимность'),
  ('home.audience.card1.text', 'ru', 'Конфиденциальность — приоритет. Без регистратуры, лишних документов и бюрократических барьеров.'),
  ('home.audience.card2.title', 'ru', 'Нужен понятный план'),
  ('home.audience.card2.text', 'ru', 'Разберем ситуацию, приоритеты и риски. После консультации вы понимаете конкретные следующие шаги.'),
  ('home.audience.card3.title', 'ru', 'Нужна помощь близкому'),
  ('home.audience.card3.text', 'ru', 'Поддержим родственников: как разговаривать, что делать в первую очередь, к кому обращаться безопасно.'),

  -- home: flow
  ('home.flow.title', 'ru', 'Как это работает'),
  ('home.flow.subtitle', 'ru', 'Простая схема без перегрузки'),
  ('home.flow.step_prefix', 'ru', 'Шаг'),
  ('home.flow.step1', 'ru', 'Вы формулируете вопрос'),
  ('home.flow.step2', 'ru', 'Получаете ответ специалиста'),
  ('home.flow.step3', 'ru', 'Вместе формируем план действий'),
  ('home.flow.step4', 'ru', 'При необходимости подключаем сопровождение'),

  -- home: services
  ('home.services.title', 'ru', 'Услуги'),
  ('home.services.subtitle', 'ru', 'Информационная поддержка и сопровождение, а не лечение'),
  ('home.services.consultation.title', 'ru', 'Информационная консультация'),
  ('home.services.consultation.text', 'ru', 'Вы формулируете вопрос и получаете ответ специалиста. Выходите с пониманием, что делать дальше.'),
  ('home.services.consultation.price', 'ru', 'Стоимость: 1000 руб'),
  ('home.services.support.title', 'ru', 'Сопровождение'),
  ('home.services.support.text', 'ru', 'Анализ ситуации, план, подбор решений, ведение клиента, контроль и корректировка.'),
  ('home.services.includes.title', 'ru', 'Что предлагает проект'),
  ('home.services.includes.1', 'ru', 'Анонимные консультации'),
  ('home.services.includes.2', 'ru', 'Проверенные материалы'),
  ('home.services.includes.3', 'ru', 'Поддержка родственников'),
  ('home.services.includes.4', 'ru', 'Подбор клиник и специалистов'),
  ('home.services.includes.5', 'ru', 'Помощь избежать мошенников'),
  ('home.services.includes.6', 'ru', 'Навигация по ресурсам и сопровождение'),

  -- home: pricing
  ('home.pricing.title', 'ru', 'Стоимость'),
  ('home.pricing.subtitle', 'ru', 'Оплата консультации и сопровождения, не медицинских услуг'),
  ('home.pricing.item1.label', 'ru', 'Консультация'),
  ('home.pricing.item1.price', 'ru', '1000 руб'),
  ('home.pricing.item2.label', 'ru', 'Сопровождение 7 дней'),
  ('home.pricing.item2.price', 'ru', '5000 руб'),
  ('home.pricing.item3.label', 'ru', 'Сопровождение 1 месяц'),
  ('home.pricing.item3.price', 'ru', '20000 руб'),
  ('home.pricing.item4.label', 'ru', 'Сопровождение 3 месяца'),
  ('home.pricing.item4.price', 'ru', '30000 руб'),
  ('home.pricing.item5.label', 'ru', 'Сопровождение 5 месяцев'),
  ('home.pricing.item5.price', 'ru', '50000 руб'),
  ('home.pricing.notice', 'ru', 'Ограничения: мы не ставим диагноз, не назначаем лечение и не выписываем рецепты.'),

  -- home: specialists + legal + final cta
  ('home.specialists.title', 'ru', 'Наши специалисты'),
  ('home.specialists.subtitle', 'ru', 'Командный подход: врачи, психологи, юристы и консультанты'),
  ('home.specialists.note', 'ru', 'В блоке представлены специалисты с открытыми профилями и подтвержденным опытом. Мы сохраняем конфиденциальность обращений и бережный формат коммуникации.'),
  ('home.legal.title', 'ru', 'Юридическая информация'),
  ('home.legal.p1', 'ru', 'Проект не оказывает медицинские услуги, не занимается диагностикой, лечением или профилактикой заболеваний.'),
  ('home.legal.p2', 'ru', 'Наша деятельность не предполагает вмешательство в организм и использование медицинского оборудования.'),
  ('home.legal.p3', 'ru', 'Наша помощь носит справочный и информационно-консультационный характер.'),
  ('home.legal.p4', 'ru', 'Мы не даём персонализированных медицинских рекомендаций или заключений, которые могут быть восприняты как оказание медицинских услуг.'),
  ('home.legal.p5', 'ru', 'Мы информируем, объясняем и помогаем сориентироваться. При необходимости направляем к лицензированным специалистам по месту их работы.'),
  ('home.final_cta.title', 'ru', 'Свяжитесь с нами анонимно'),
  ('home.final_cta.text', 'ru', 'Опишите ситуацию в удобном формате. Мы ответим и предложим понятный следующий шаг.'),
  ('home.final_cta.button', 'ru', 'Оставить запрос'),

  -- about us
  ('about.hero.title', 'ru', 'О нас'),
  ('about.hero.subtitle', 'ru', 'Пространство для тех, кто ищет помощь без осуждения'),
  ('about.philosophy.title', 'ru', 'Наша философия'),
  ('about.philosophy.p1', 'ru', '«АНТИНАРКОЛОГИЯ» — не медицинская организация и не клиника. Это независимый информационно-консультационный проект, созданный пациентами для пациентов. Наша цель — облегчить доступ к профессионалам (врачам, психологам, юристам и др.) без бюрократических преград.'),
  ('about.philosophy.p2', 'ru', 'Мы не занимаемся диагностикой, лечением или профилактикой заболеваний. Мы информируем, объясняем и помогаем сориентироваться: где найти помощь, как понять проблему и какие шаги предпринять. При необходимости направляем к лицензированным специалистам.'),
  ('about.philosophy.p3', 'ru', 'Название «АНТИНАРКОЛОГИЯ» — маркетинговый ход, а не призыв к отрицанию медицины. Мы дополняем существующую систему, давая быстрый и безопасный доступ к информации и экспертному мнению.'),
  ('about.stats.years', 'ru', '15+'),
  ('about.stats.years_label', 'ru', 'Лет практики'),
  ('about.stats.cases', 'ru', '500+'),
  ('about.stats.cases_label', 'ru', 'Успешных случаев'),
  ('about.stats.confidentiality', 'ru', '100%'),
  ('about.stats.confidentiality_label', 'ru', 'Конфиденциальность'),
  ('about.principles.title', 'ru', 'Ключевые принципы'),
  ('about.principles.subtitle', 'ru', 'То, на чем держится проект'),
  ('about.principles.1.title', 'ru', 'Простота доступа'),
  ('about.principles.1.text', 'ru', 'Прямая связь с экспертами без очередей, регистратуры и лишних документов.'),
  ('about.principles.2.title', 'ru', 'Анонимность и отсутствие стигмы'),
  ('about.principles.2.text', 'ru', 'Конфиденциальность — приоритет. Уважительное отношение без осуждения.'),
  ('about.principles.3.title', 'ru', 'Командный подход'),
  ('about.principles.3.text', 'ru', 'Врачи, психологи, юристы и другие специалисты работают вместе как команда.'),
  ('about.principles.4.title', 'ru', 'Ориентация на доказательную науку'),
  ('about.principles.4.text', 'ru', 'Мы опираемся на современную научную базу и помогаем отличать реальную помощь от мошенников.'),
  ('about.advantages.title', 'ru', 'Почему выбирают нас'),
  ('about.advantages.subtitle', 'ru', 'Наши ключевые преимущества'),
  ('about.advantages.1.title', 'ru', 'Полная конфиденциальность'),
  ('about.advantages.1.text', 'ru', 'Ваши данные защищены. Никакой постановки на учет, никаких рисков для ваших прав.'),
  ('about.advantages.2.title', 'ru', 'Опытные специалисты'),
  ('about.advantages.2.text', 'ru', 'Врачи-психиатры-наркологи, психологи, психотерапевты с многолетним опытом работы.'),
  ('about.advantages.3.title', 'ru', 'Гибкий формат'),
  ('about.advantages.3.text', 'ru', 'Онлайн-созвоны в удобное для вас время. Работаем из любой точки мира.'),
  ('about.advantages.4.title', 'ru', 'Фокус на правах пациента'),
  ('about.advantages.4.text', 'ru', 'Мы защищаем ваши интересы и работаем на основе уважения, свободы и осознанности.'),
  ('about.final_cta.title', 'ru', 'Готовы начать?'),
  ('about.final_cta.text', 'ru', 'Познакомьтесь с нашими специалистами и выберите того, кто вам подходит'),
  ('about.final_cta.button1', 'ru', 'Узнать о специалистах'),
  ('about.final_cta.button2', 'ru', 'Записаться сейчас'),

  -- about company
  ('company.hero.title', 'ru', 'О компании'),
  ('company.hero.subtitle', 'ru', 'Независимый проект на принципах гуманности и профессионализма'),
  ('company.who_we_are.title', 'ru', 'Кто мы'),
  ('company.who_we_are.p1', 'ru', 'АНТИНаркология — независимый проект, основанный на принципах гуманности и профессионализма. Мы объединяем экспертов с многолетним опытом, чтобы предоставить альтернативу традиционной системе.'),
  ('company.who_we_are.p2', 'ru', 'Мы не занимаемся диагностикой, лечением или профилактикой заболеваний. Наша деятельность носит справочный и информационно-консультационный характер: мы помогаем понять ситуацию, выбрать безопасные шаги, найти проверенные ресурсы и специалистов.'),
  ('company.values.1.title', 'ru', 'Наша цель'),
  ('company.values.1.text', 'ru', 'Облегчить доступ к профессионалам (врачам, психологам, юристам и др.) без бюрократических преград.'),
  ('company.values.2.title', 'ru', 'Наш подход'),
  ('company.values.2.text', 'ru', 'Информируем, объясняем и помогаем сориентироваться: план действий, навигация, сопровождение.'),
  ('company.values.3.title', 'ru', 'Наша структура'),
  ('company.values.3.text', 'ru', 'Не клиника и не медицинская организация. При необходимости направляем к лицензированным специалистам.'),
  ('company.history.title', 'ru', 'История развития'),
  ('company.history.subtitle', 'ru', 'Путь от идеи до работающего проекта'),
  ('company.milestone.1.year', 'ru', '2023'),
  ('company.milestone.1.title', 'ru', 'Запуск проекта'),
  ('company.milestone.1.text', 'ru', 'Запуск независимого информационно-консультационного проекта'),
  ('company.milestone.2.year', 'ru', '2023'),
  ('company.milestone.2.title', 'ru', 'Первые 100 клиентов'),
  ('company.milestone.2.text', 'ru', 'Успешное начало работы и положительные отзывы'),
  ('company.milestone.3.year', 'ru', '2024'),
  ('company.milestone.3.title', 'ru', 'Расширение команды'),
  ('company.milestone.3.text', 'ru', 'Привлечение дополнительных специалистов высшей категории'),
  ('company.milestone.4.year', 'ru', '2025'),
  ('company.milestone.4.title', 'ru', 'Более 500 консультаций'),
  ('company.milestone.4.text', 'ru', 'Продолжаем помогать людям по всей России'),
  ('company.team.title', 'ru', 'Наша команда'),
  ('company.team.subtitle', 'ru', 'Опытные специалисты, которым вы можете доверять'),
  ('company.final_cta.title', 'ru', 'Начните путь к изменениям'),
  ('company.final_cta.text', 'ru', 'Оставьте запрос и получите понятный следующий шаг без очередей и бюрократии'),
  ('company.final_cta.button', 'ru', 'Оставить запрос'),

  -- booking
  ('booking.page_title', 'ru', 'Запись на консультацию'),
  ('booking.page_subtitle', 'ru', 'Выберите удобные дату и время, оставьте контакт — мы свяжемся с вами.'),
  ('booking.page_notice', 'ru', 'Формат онлайн. Конфиденциально. Не диагностика и не лечение. Мы не назначаем терапию и не выписываем рецепты.'),
  ('booking.step1.title', 'ru', 'Шаг 1: Выберите дату и время'),
  ('booking.step1.date_label', 'ru', 'Выберите дату'),
  ('booking.step1.date_placeholder', 'ru', 'Выберите дату'),
  ('booking.step1.time_label', 'ru', 'Выберите время'),
  ('booking.step1.next_button', 'ru', 'Далее'),
  ('booking.step2.title', 'ru', 'Шаг 2: Контакт для ответа'),
  ('booking.form.name', 'ru', 'Имя *'),
  ('booking.form.name_placeholder', 'ru', 'Ваше имя'),
  ('booking.form.email', 'ru', 'Email *'),
  ('booking.form.email_placeholder', 'ru', 'your@email.com'),
  ('booking.form.phone', 'ru', 'Телефон (опционально)'),
  ('booking.form.phone_placeholder', 'ru', '+7 (XXX) XXX-XX-XX'),
  ('booking.form.description', 'ru', 'Кратко опишите запрос'),
  ('booking.form.description_placeholder', 'ru', 'Опишите ситуацию и вопрос, с которым нужна консультация...'),
  ('booking.form.consent', 'ru', 'Я согласен с условиями конфиденциальности. Понимаю, что консультация носит информационный характер и не является медицинской услугой.'),
  ('booking.form.back_button', 'ru', 'Назад'),
  ('booking.form.submit_button', 'ru', 'Отправить заявку'),
  ('booking.form.submitting', 'ru', 'Отправка...'),
  ('booking.success.title', 'ru', 'Запись подтверждена!'),
  ('booking.success.text', 'ru', 'Ваша заявка успешно отправлена. Мы свяжемся с вами в ближайшее время для подтверждения.'),
  ('booking.success.details_title', 'ru', 'Детали записи:'),
  ('booking.success.detail_date', 'ru', 'Дата:'),
  ('booking.success.detail_time', 'ru', 'Время:'),
  ('booking.success.detail_name', 'ru', 'Имя:'),
  ('booking.success.detail_email', 'ru', 'Email:'),
  ('booking.success.notice', 'ru', 'Это информационно-консультационный формат, не медицинская услуга. Если потребуется медицинская помощь, мы подскажем, куда обратиться к лицензированным специалистам по месту их работы.'),
  ('booking.success.pay_button', 'ru', 'Оплатить'),
  ('booking.payment.title', 'ru', 'Оплата'),
  ('booking.payment.description', 'ru', 'Введите данные карты для подтверждения оплаты.\nЭто демонстрационный режим без списания средств.'),
  ('booking.payment.card_number', 'ru', 'Номер карты'),
  ('booking.payment.expiry', 'ru', 'Срок действия'),
  ('booking.payment.cvv', 'ru', 'CVV'),
  ('booking.payment.holder', 'ru', 'Имя держателя карты'),
  ('booking.payment.confirm', 'ru', 'Подтвердить оплату'),
  ('booking.payment.confirming', 'ru', 'Подтверждаем оплату...'),
  ('booking.payment.close', 'ru', 'Закрыть'),
  ('booking.payment.success', 'ru', 'Оплата успешно подтверждена.'),
  ('booking.payment.after_text', 'ru', 'Для завершения записи свяжитесь с нами любым удобным способом:'),
  ('booking.payment.phones', 'ru', 'Телефоны'),
  ('booking.payment.telegram', 'ru', 'Telegram'),
  ('booking.payment.max', 'ru', 'MAX'),
  ('booking.payment.telegram_link', 'ru', 'Написать в Telegram'),
  ('booking.payment.max_link', 'ru', 'Связаться через MAX'),
  ('booking.payment.copy_phone', 'ru', 'Скопировать номер'),
  ('booking.payment.copied', 'ru', 'Номер скопирован'),
  ('booking.payment.copy_error', 'ru', 'Не удалось скопировать автоматически, пожалуйста скопируйте вручную.'),
  ('booking.error.telegram_send_failed', 'ru', 'Не удалось отправить заявку в Telegram'),
  ('booking.error.send_default', 'ru', 'Ошибка отправки'),
  ('booking.error.payment_invalid', 'ru', 'Пожалуйста, заполните данные карты корректно.'),
  ('booking.error.telegram_saved_local', 'ru', 'Заявка сохранена локально, но в Telegram не отправлена.'),
  ('booking.telegram.new_request_title', 'ru', 'Новая заявка с сайта АНТИНАРКОЛОГИЯ'),
  ('booking.telegram.name', 'ru', 'Имя:'),
  ('booking.telegram.email', 'ru', 'Email:'),
  ('booking.telegram.phone', 'ru', 'Телефон:'),
  ('booking.telegram.phone_empty', 'ru', 'не указан'),
  ('booking.telegram.date', 'ru', 'Дата:'),
  ('booking.telegram.time', 'ru', 'Время:'),
  ('booking.telegram.request', 'ru', 'Запрос:'),
  ('booking.telegram.request_empty', 'ru', 'не указан'),

  -- offer
  ('offer.title', 'ru', 'Договор-оферта'),
  ('offer.subtitle', 'ru', 'Публичная оферта об оказании информационно-консультационных услуг.'),
  ('offer.download_button', 'ru', 'Скачать оферту (.docx)'),
  ('offer.request_button', 'ru', 'Оставить запрос'),
  ('offer.body', 'ru', $$ДОГОВОР — ОФЕРТА
об оказании информационно-консультационных услуг
г. Симферополь   «15» марта 2026 года

Настоящая Оферта является предложением самозанятого Мандыбуры Андрея Васильевича (далее — «Исполнитель»)
заключить договор об оказании информационно-консультационных услуг с любым дееспособным лицом
(далее — «Заказчик») на условиях, изложенных ниже.

Ключевые условия (кратко):
- Полный и безоговорочный акцепт оферты — оплата услуг.
- Консультация носит информационный характер и не является медицинской услугой.
- Исполнитель не ставит диагноз и не назначает план диагностики и лечения.
- Форматы оказания услуг: видеосвязь, телефон, текстовая переписка и иные согласованные способы.
- Конфиденциальность: стороны обязуются сохранять конфиденциальность полученной информации.
- Персональные данные обрабатываются в целях исполнения договора и коммуникации.

Полный текст оферты доступен ниже и в файле для скачивания.

1. ОБЩИЕ ПОЛОЖЕНИЯ и ТЕРМИНЫ.
1.1. Настоящая Оферта составлена в соответствии со ст. 435, 437 Гражданского кодекса РФ и является публичной офертой.
1.2. Настоящая Оферта содержит существенные условия Договора оказания информационно-консультационных услуг Исполнителем.
1.3. Полным и безоговорочным акцептом настоящей Оферты является оплата Заказчиком услуг Исполнителя.
1.4. Заказчик обязан полностью ознакомиться с условиями настоящей Оферты до момента оплаты.
1.5. Акцепт настоящей Оферты является подтверждением того, что все условия Оферты принимаются Заказчиком целиком и полностью.
1.6. Осуществляя акцепт настоящей Оферты Заказчик подтверждает возможность пользоваться услугами дистанционно.
1.7. Исполнитель вправе изменять условия оферты в одностороннем порядке, публикуя новую редакцию на сайте.
1.8. Термины: Оферта, Акцепт, Договор, Информационно-консультационные услуги (Консультация).

2. ПРЕДМЕТ ДОГОВОРА
2.1. Исполнитель оказывает информационно-консультационные услуги, Заказчик принимает и оплачивает их.
2.2. Перечень, сроки и стоимость услуг устанавливаются на сайте Исполнителя.
2.3. Услуга оказывается дистанционно.
2.4. Услуги носят информационный характер и не являются медицинскими услугами.
2.5. Исполнитель является самозанятым лицом.

3. СТОИМОСТЬ УСЛУГ
3.1. Стоимость услуг определяется по тарифам, указанным на сайте Исполнителя.
3.2. Исполнитель вправе изменять тарифы.
3.3. Договор считается заключенным с момента оплаты.
3.4. Оплата — 100% предварительно (если не согласовано иначе).

4. ПРАВА И ОБЯЗАННОСТИ СТОРОН
4.1. Исполнитель обязуется оказывать услуги качественно и соблюдать конфиденциальность.
4.2. Исполнитель вправе менять условия договора, переносить консультацию и отказывать в услуге в порядке оферты.
4.3. Заказчик обязуется предоставить актуальные контакты и соблюдать правила общения.

5. ПОРЯДОК И УСЛОВИЯ ОКАЗАНИЯ УСЛУГ.
5.1. Информация об услугах публикуется на сайте.
5.2. Формат: видео/телефон/переписка и иные согласованные способы.
5.3. Заказчик направляет заявку через сайт или email.
5.4. Дата/время согласуются перепиской.
5.5. При неявке более 15 минут консультация считается проведенной.

6. ПЕРСОНАЛЬНЫЕ ДАННЫЕ И ИХ ИСПОЛЬЗОВАНИЕ.
6.1–6.5. Заказчик дает согласие на обработку персональных данных на условиях оферты.

7. КОНФИДЕНЦИАЛЬНОСТЬ
7.1–7.6. Стороны сохраняют конфиденциальность информации.

8. ОТВЕТСТВЕННОСТЬ СТОРОН
8.1–8.8. Ответственность определяется законодательством РФ и условиями оферты.

9. СРОК ДЕЙСТВИЯ ДОГОВОРА.
9.1–9.2. Договор действует с момента акцепта до исполнения обязательств.

10. ЗАКЛЮЧИТЕЛЬНЫЕ ПОЛОЖЕНИЯ.
10.1–10.7. Порядок урегулирования споров и применимое право — РФ.

РЕКВИЗИТЫ ИСПОЛНИТЕЛЯ:
Мандыбура Андрей Васильевич, ИНН 773137689830, ОГРНИП 325774600387027.$$),

  -- faq component
  ('faq.title', 'ru', 'Часто задаваемые вопросы'),
  ('faq.subtitle', 'ru', 'Короткие ответы о формате, стоимости и юридических границах проекта'),
  ('faq.1.question', 'ru', 'Конфиденциально ли это? Будут ли переданы мои данные?'),
  ('faq.1.answer', 'ru', 'Да. Конфиденциальность — приоритет. Мы не передаем ваши данные в медицинские базы и не ставим на учет.'),
  ('faq.2.question', 'ru', 'В каком формате проходят консультации?'),
  ('faq.2.answer', 'ru', 'Онлайн: в мессенджере или созвоне. Обычно первый ответ можно получить быстро, без посещения клиники.'),
  ('faq.3.question', 'ru', 'Какова стоимость консультации?'),
  ('faq.3.answer_1', 'ru', 'Информационная консультация — 1000 руб.'),
  ('faq.3.answer_2', 'ru', 'Сопровождение: 7 дней — 5000 руб, 1 месяц — 20000 руб, 3 месяца — 30000 руб, 5 месяцев — 50000 руб.'),
  ('faq.3.answer_3', 'ru', 'Это не медицинская услуга.'),
  ('faq.4.question', 'ru', 'Нужно ли мне предоставлять медицинские документы?'),
  ('faq.4.answer', 'ru', 'Нет, документы не обязательны. Вы можете обратиться с вопросом в свободной форме.'),
  ('faq.5.question', 'ru', 'Как быстро я могу попасть на консультацию?'),
  ('faq.5.answer', 'ru', 'Обычно мы отвечаем в ближайшее время и согласуем удобный формат связи.'),
  ('faq.6.question', 'ru', 'Вы назначаете лечение или ставите диагноз?'),
  ('faq.6.answer', 'ru', 'Нет. В рамках проекта мы информируем, объясняем и помогаем с навигацией. При необходимости направляем к лицензированным специалистам.'),
  ('faq.7.question', 'ru', 'Могут ли мои родственники участвовать в консультациях?'),
  ('faq.7.answer', 'ru', 'Да. Мы отдельно поддерживаем родственников и помогаем выстроить безопасный план действий.'),
  ('faq.8.question', 'ru', 'Что делать, если мне нужна экстренная помощь?'),
  ('faq.8.answer', 'ru', 'Если есть угроза жизни или здоровью, сразу обратитесь в экстренные службы. Мы не заменяем неотложную медицинскую помощь.'),

  -- awards
  ('awards.title', 'ru', 'Наши достижения'),
  ('awards.subtitle', 'ru', 'Факты, которые укрепляют доверие к проекту и команде'),
  ('awards.achievement.1.title', 'ru', 'Специалисты высшей категории'),
  ('awards.achievement.1.text', 'ru', 'Команда с большим практическим опытом работы в сложных случаях'),
  ('awards.achievement.2.title', 'ru', 'Международный опыт'),
  ('awards.achievement.2.text', 'ru', 'Практика и обмен опытом с коллегами из США, Канады, Австрии и других стран'),
  ('awards.achievement.3.title', 'ru', 'Ключевые проекты в Крыму'),
  ('awards.achievement.3.text', 'ru', 'Участие во внедрении программ реабилитации и системной помощи'),
  ('awards.achievement.4.title', 'ru', 'Образование и ВОЗ-практики'),
  ('awards.achievement.4.text', 'ru', 'Работа в образовательных инициативах и проектах, связанных с подходами ВОЗ'),
  ('awards.confirmation_title', 'ru', 'Подтверждение компетенций'),
  ('awards.certificate.1.title', 'ru', 'Документ о профильной квалификации'),
  ('awards.certificate.1.year', 'ru', 'по запросу'),
  ('awards.certificate.2.title', 'ru', 'Подтверждение участия в международных программах'),
  ('awards.certificate.2.year', 'ru', 'по запросу'),
  ('awards.certificate.3.title', 'ru', 'Материалы образовательных проектов'),
  ('awards.certificate.3.year', 'ru', 'по запросу'),
  ('awards.certificate.4.title', 'ru', 'Подтверждения практического опыта'),
  ('awards.certificate.4.year', 'ru', 'по запросу'),
  ('awards.available_prefix', 'ru', 'Доступно:'),
  ('awards.footer_note', 'ru', 'Подробные подтверждения квалификации предоставляются по запросу'),
  ('awards.more_button', 'ru', 'узнать больше'),

  -- stats
  ('stats.1.value', 'ru', '500+'),
  ('stats.1.label', 'ru', 'Довольных клиентов'),
  ('stats.2.value', 'ru', '15+'),
  ('stats.2.label', 'ru', 'Лет опыта'),
  ('stats.3.value', 'ru', '100% конфиденциально'),
  ('stats.3.label', 'ru', 'Полная защита ваших данных'),
  ('stats.4.value', 'ru', '85%'),
  ('stats.4.label', 'ru', 'Успешных результатов'),

  -- testimonials
  ('testimonials.title', 'ru', 'Блок доверия'),
  ('testimonials.subtitle', 'ru', 'Прозрачный процесс, уважительный подход и конфиденциальность'),
  ('testimonials.1.name', 'ru', 'Александр К.'),
  ('testimonials.1.initial', 'ru', 'А'),
  ('testimonials.1.text', 'ru', 'Обратился в сложный период. Получил понятный разбор ситуации и конкретный план действий без давления и осуждения.'),
  ('testimonials.1.date', 'ru', 'Январь 2025'),
  ('testimonials.2.name', 'ru', 'Мария С.'),
  ('testimonials.2.initial', 'ru', 'М'),
  ('testimonials.2.text', 'ru', 'Для меня была критична анонимность. Все прошло спокойно и по делу: объяснили, куда обращаться и как не попасть к мошенникам.'),
  ('testimonials.2.date', 'ru', 'Декабрь 2024'),
  ('testimonials.3.name', 'ru', 'Дмитрий В.'),
  ('testimonials.3.initial', 'ru', 'Д'),
  ('testimonials.3.text', 'ru', 'Понравился уважительный тон и четкий процесс. Онлайн-формат сэкономил время, а маршрут действий стал понятным уже после первой консультации.'),
  ('testimonials.3.date', 'ru', 'Ноябрь 2024'),
  ('testimonials.4.name', 'ru', 'Елена П.'),
  ('testimonials.4.initial', 'ru', 'Е'),
  ('testimonials.4.text', 'ru', 'Обращалась за поддержкой для родственника. Помогли выстроить коммуникацию и по шагам объяснили, что делать дальше.'),
  ('testimonials.4.date', 'ru', 'Октябрь 2024'),
  ('testimonials.recommendation', 'ru', '98% клиентов рекомендуют формат консультаций и сопровождения'),

  -- specialists data + card
  ('specialists.card.anonymous_note', 'ru', 'Специалист участвует анонимно. Мы сохраняем конфиденциальность как клиентов, так и команды. Это часть принципа: «сделай доброе дело и пусть об этом никто не узнает».'),
  ('specialists.card.photo_temp_note', 'ru', 'Фото временное. Для публикации необходимо заменить на реальное фото специалиста.'),
  ('specialists.card.book_button', 'ru', 'Записаться к этому специалисту'),
  ('specialists.1.name', 'ru', 'Андрей Васильевич Мандыбура'),
  ('specialists.1.title', 'ru', 'Врач-нарколог'),
  ('specialists.1.experience', 'ru', '30+ лет практики'),
  ('specialists.1.location', 'ru', 'Крым'),
  ('specialists.1.specialty.1', 'ru', 'Навигация по лечению'),
  ('specialists.1.specialty.2', 'ru', 'Снижение рисков'),
  ('specialists.1.specialty.3', 'ru', 'Маршрут к лицензированным врачам'),
  ('specialists.1.description', 'ru', 'Помогает быстро понять безопасные шаги и выстроить понятный маршрут действий.'),
  ('specialists.1.full_bio', 'ru', 'Консультирует по вопросам зависимости в информационном формате. Не назначает лечение в рамках проекта, помогает выбрать проверенного специалиста и избежать опасных решений.'),
  ('specialists.2.name', 'ru', 'Григорий Владимирович Авдиенко'),
  ('specialists.2.title', 'ru', 'Психиатр'),
  ('specialists.2.experience', 'ru', '20+ лет практики'),
  ('specialists.2.location', 'ru', 'Крым'),
  ('specialists.2.specialty.1', 'ru', 'Кризисные ситуации'),
  ('specialists.2.specialty.2', 'ru', 'Сопровождение семьи'),
  ('specialists.2.specialty.3', 'ru', 'Оценка рисков'),
  ('specialists.2.description', 'ru', 'Помогает структурировать ситуацию и определить приоритеты.'),
  ('specialists.2.full_bio', 'ru', 'Работает с комплексными случаями, когда важно быстро определить риски и последовательность действий. При необходимости рекомендует очное обращение в лицензированные учреждения.'),

  -- admin page
  ('admin.login.title', 'ru', 'Админ-панель'),
  ('admin.login.subtitle', 'ru', 'Введите пароль для просмотра заявок'),
  ('admin.login.password_label', 'ru', 'Пароль'),
  ('admin.login.password_placeholder', 'ru', 'Введите пароль'),
  ('admin.login.button', 'ru', 'Войти'),
  ('admin.login.error_wrong_password', 'ru', 'Неверный пароль'),
  ('admin.requests.title', 'ru', 'Заявки'),
  ('admin.requests.refresh_button', 'ru', 'Обновить'),
  ('admin.requests.json_title', 'ru', 'JSON формат'),
  ('admin.requests.phone_empty', 'ru', 'Телефон не указан'),
  ('admin.requests.description_empty', 'ru', 'Без описания'),
  ('admin.requests.empty_state', 'ru', 'Пока нет заявок. Отправьте заявку через форму записи.')
on conflict (key, locale)
do update set
  value = excluded.value,
  updated_at = now();

-- =========================
-- Client cabinet (accounts)
-- =========================

create table if not exists client_accounts (
  id text primary key,
  email text not null unique,
  password_salt text not null,
  password_hash text not null,
  full_name text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists client_accounts_email_idx on client_accounts (email);

alter table booking_requests
  add column if not exists card_last4 text;

-- Seed UI texts for client cabinet + booking password
insert into site_texts (key, locale, value)
values
  ('cabinet.login.title', 'ru', 'Личный кабинет'),
  ('cabinet.login.subtitle', 'ru', 'Войдите, чтобы посмотреть ваши заявки и оплату'),
  ('cabinet.login.email_label', 'ru', 'Email'),
  ('cabinet.login.email_placeholder', 'ru', 'your@email.com'),
  ('cabinet.login.password_label', 'ru', 'Пароль'),
  ('cabinet.login.password_placeholder', 'ru', 'Введите пароль'),
  ('cabinet.login.button', 'ru', 'Войти'),
  ('cabinet.login.error', 'ru', 'Неверный email или пароль'),

  ('cabinet.nav.profile', 'ru', 'Личные данные'),
  ('cabinet.nav.bookings', 'ru', 'Мои заявки'),
  ('cabinet.nav.payments', 'ru', 'Оплаты'),

  ('cabinet.profile.full_name_label', 'ru', 'Имя'),
  ('cabinet.profile.phone_label', 'ru', 'Телефон'),
  ('cabinet.profile.save_button', 'ru', 'Сохранить'),

  ('cabinet.bookings.empty_state', 'ru', 'Пока нет заявок'),

  ('cabinet.payment.status.unpaid', 'ru', 'Не оплачено'),
  ('cabinet.payment.status.paid', 'ru', 'Оплачено'),

  -- booking step2 account password
  ('booking.form.account_password', 'ru', 'Пароль для кабинета *'),
  ('booking.form.account_password_confirm', 'ru', 'Повторите пароль *'),
  ('booking.form.account_password_placeholder', 'ru', 'Введите пароль'),
  ('booking.form.account_password_confirm_placeholder', 'ru', 'Повторите пароль'),

  ('booking.error.account_password_mismatch', 'ru', 'Пароли не совпадают.'),
  ('booking.error.account_password_invalid', 'ru', 'Пароль слишком короткий. Минимум 6 символов.'),
  ('booking.error.account_exists_wrong_password', 'ru', 'Такой email уже зарегистрирован, но пароль неверный.'),
  ('cabinet.payments.empty_state', 'ru', 'Пока нет оплат'),
  ('header.nav.cabinet', 'ru', 'Кабинет')
on conflict (key, locale)
do update set
  value = excluded.value,
  updated_at = now();
