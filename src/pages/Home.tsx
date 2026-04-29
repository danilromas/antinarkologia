import { CheckCircle2, Shield, Users, Compass, Lock, UserCheck, Clock, ArrowRight } from 'lucide-react';
import SpecialistCard from '../components/SpecialistCard';
import Testimonials from '../components/Testimonials';
import Awards from '../components/Awards';
import FAQ from '../components/FAQ';
import { specialists } from '../data/specialists';
import EditableText from '../components/EditableText';

interface HomeProps {
  onNavigate: (page: string, specialistId?: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const services = [
    { key: 'home.services.includes.1', fallback: 'Анонимные консультации' },
    { key: 'home.services.includes.2', fallback: 'Проверенные материалы' },
    { key: 'home.services.includes.3', fallback: 'Поддержка родственников' },
    { key: 'home.services.includes.4', fallback: 'Подбор клиник и специалистов' },
    { key: 'home.services.includes.5', fallback: 'Помощь избежать мошенников' },
    { key: 'home.services.includes.6', fallback: 'Навигация по ресурсам и сопровождение' }
  ];

  const flow = [
    { key: 'home.flow.step1', fallback: 'Вы формулируете вопрос' },
    { key: 'home.flow.step2', fallback: 'Получаете ответ специалиста' },
    { key: 'home.flow.step3', fallback: 'Вместе формируем план действий' },
    { key: 'home.flow.step4', fallback: 'При необходимости подключаем сопровождение' }
  ];

  return (
    <div className="min-h-screen">
      <section
        className="relative bg-blue-500 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid-white/5 bg-[size:30px_30px]"></div>
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6">
            <span className="bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
              <EditableText textKey="home.hero.badge" fallback="Анонимно и без бюрократии" />
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 animate-fade-in leading-tight whitespace-pre-line">
            <EditableText textKey="home.hero.title" fallback={'АНТИНАРКОЛОГИЯ\nпрямая связь с экспертами'} />
          </h1>
          <p className="text-xl text-blue-100 mb-6 max-w-3xl mx-auto leading-relaxed">
            <EditableText textKey="home.hero.subtitle" fallback="Конфиденциально, быстро, без очередей, регистратуры и документов." />
          </p>
          <p className="text-base text-blue-50 mb-10 max-w-3xl mx-auto leading-relaxed">
            <EditableText textKey="home.hero.description" fallback="Мы не клиника и не медицинская организация. Проект создан пациентами для пациентов: информируем, объясняем и помогаем выбрать следующий шаг." />
          </p>
          <p className="text-sm text-blue-100/90 mb-10 max-w-3xl mx-auto leading-relaxed">
            <EditableText textKey="home.hero.notice" fallback="Важно: мы не ставим диагноз, не назначаем лечение и не выписываем рецепты. При необходимости направляем к лицензированным специалистам." />
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('booking')}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center"
            >
              <EditableText textKey="home.hero.cta_primary" fallback="Получить консультацию" />
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="bg-blue-500/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-500/30 transition-all border-2 border-white/30"
            >
              <EditableText textKey="home.hero.cta_secondary" fallback="Нужна помощь родственнику" />
            </button>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4"><EditableText textKey="home.about.title" fallback="О проекте" /></h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              <EditableText textKey="home.about.subtitle" fallback="«АНТИНАРКОЛОГИЯ» — независимый информационно-консультационный проект. Мы помогаем сориентироваться и выйти на лицензированных специалистов." />
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-10 shadow-lg mb-12 border border-blue-100">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              <EditableText textKey="home.about.p1" fallback="Мы не лечим и не ставим диагнозы. Наша задача — дать ясную информацию, снизить тревогу и помочь принять безопасное решение." />
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              <EditableText textKey="home.about.p2" fallback="Основные принципы: анонимность, отсутствие стигмы, доказательный подход, командная работа специалистов и уважительное отношение к каждому запросу." />
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg"><EditableText textKey="home.cards.anonymity.title" fallback="Анонимность" /></h3>
              <p className="text-sm text-gray-600"><EditableText textKey="home.cards.anonymity.text" fallback="Без постановки на учет и передачи данных" /></p>
            </div>
            <div className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg"><EditableText textKey="home.cards.team.title" fallback="Команда" /></h3>
              <p className="text-sm text-gray-600"><EditableText textKey="home.cards.team.text" fallback="Врачи, психологи, юристы и консультанты" /></p>
            </div>
            <div className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Compass className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg"><EditableText textKey="home.cards.navigation.title" fallback="Навигация" /></h3>
              <p className="text-sm text-gray-600"><EditableText textKey="home.cards.navigation.text" fallback="Пошаговый маршрут: что делать дальше" /></p>
            </div>
            <div className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg"><EditableText textKey="home.cards.no_stigma.title" fallback="Без стигмы" /></h3>
              <p className="text-sm text-gray-600"><EditableText textKey="home.cards.no_stigma.text" fallback="Уважительно и без осуждения" /></p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4"><EditableText textKey="home.audience.title" fallback="Кому подходит" /></h2>
            <p className="text-lg text-gray-600"><EditableText textKey="home.audience.subtitle" fallback="Если вы не понимаете, куда идти дальше — начните с консультации" /></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <Lock className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900"><EditableText textKey="home.audience.card1.title" fallback="Нужна анонимность" /></h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                <EditableText textKey="home.audience.card1.text" fallback="Конфиденциальность — приоритет. Без регистратуры, лишних документов и бюрократических барьеров." />
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <UserCheck className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900"><EditableText textKey="home.audience.card2.title" fallback="Нужен понятный план" /></h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                <EditableText textKey="home.audience.card2.text" fallback="Разберем ситуацию, приоритеты и риски. После консультации вы понимаете конкретные следующие шаги." />
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900"><EditableText textKey="home.audience.card3.title" fallback="Нужна помощь близкому" /></h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                <EditableText textKey="home.audience.card3.text" fallback="Поддержим родственников: как разговаривать, что делать в первую очередь, к кому обращаться безопасно." />
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4"><EditableText textKey="home.flow.title" fallback="Как это работает" /></h2>
            <p className="text-lg text-gray-600"><EditableText textKey="home.flow.subtitle" fallback="Простая схема без перегрузки" /></p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {flow.map((item, index) => (
              <div key={item.key} className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <p className="text-sm font-semibold text-blue-600 mb-2"><EditableText textKey="home.flow.step_prefix" fallback="Шаг" /> {index + 1}</p>
                <p className="text-gray-800"><EditableText textKey={item.key} fallback={item.fallback} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4"><EditableText textKey="home.services.title" fallback="Услуги" /></h2>
            <p className="text-lg text-gray-600"><EditableText textKey="home.services.subtitle" fallback="Информационная поддержка и сопровождение, а не лечение" /></p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3"><EditableText textKey="home.services.consultation.title" fallback="Информационная консультация" /></h3>
              <p className="text-gray-600 mb-4">
                <EditableText textKey="home.services.consultation.text" fallback="Вы формулируете вопрос и получаете ответ специалиста. Выходите с пониманием, что делать дальше." />
              </p>
              <p className="text-blue-700 font-semibold"><EditableText textKey="home.services.consultation.price" fallback="Стоимость: 1000 руб" /></p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3"><EditableText textKey="home.services.support.title" fallback="Сопровождение" /></h3>
              <p className="text-gray-600">
                <EditableText textKey="home.services.support.text" fallback="Анализ ситуации, план, подбор решений, ведение клиента, контроль и корректировка." />
              </p>
            </div>
          </div>
          <div className="mt-8 bg-white rounded-xl p-8 shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4"><EditableText textKey="home.services.includes.title" fallback="Что предлагает проект" /></h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {services.map((item) => (
                <p key={item.key} className="text-gray-700 flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <EditableText textKey={item.key} fallback={item.fallback} />
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4"><EditableText textKey="home.pricing.title" fallback="Стоимость" /></h2>
            <p className="text-lg text-gray-600"><EditableText textKey="home.pricing.subtitle" fallback="Оплата консультации и сопровождения, не медицинских услуг" /></p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              ['Консультация', '1000 руб'],
              ['Сопровождение 7 дней', '5000 руб'],
              ['Сопровождение 1 месяц', '20000 руб'],
              ['Сопровождение 3 месяца', '30000 руб'],
              ['Сопровождение 5 месяцев', '50000 руб']
            ].map(([label, price], index) => (
              <div key={label} className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                <p className="text-sm text-gray-600 mb-2"><EditableText textKey={`home.pricing.item${index + 1}.label`} fallback={label} /></p>
                <p className="text-xl font-bold text-gray-900"><EditableText textKey={`home.pricing.item${index + 1}.price`} fallback={price} /></p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-6">
            <EditableText textKey="home.pricing.notice" fallback="Ограничения: мы не ставим диагноз, не назначаем лечение и не выписываем рецепты." />
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4"><EditableText textKey="home.specialists.title" fallback="Наши специалисты" /></h2>
            <p className="text-lg text-gray-600"><EditableText textKey="home.specialists.subtitle" fallback="Командный подход: врачи, психологи, юристы и консультанты" /></p>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 text-sm text-gray-700 mb-8">
            <EditableText textKey="home.specialists.note" fallback="В блоке представлены специалисты с открытыми профилями и подтвержденным опытом. Мы сохраняем конфиденциальность обращений и бережный формат коммуникации." />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialists.map(specialist => (
              <SpecialistCard
                key={specialist.id}
                specialist={specialist}
                onBook={(id) => onNavigate('booking', id)}
              />
            ))}
          </div>
        </div>
      </section>

      <Awards />

      <Testimonials />

      <FAQ />

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4"><EditableText textKey="home.legal.title" fallback="Юридическая информация" /></h2>
          <p className="text-gray-300 mb-4">
            <EditableText textKey="home.legal.p1" fallback="Проект не оказывает медицинские услуги, не занимается диагностикой, лечением или профилактикой заболеваний." />
          </p>
          <p className="text-gray-300 mb-4">
            <EditableText textKey="home.legal.p2" fallback="Наша деятельность не предполагает вмешательство в организм и использование медицинского оборудования." />
          </p>
          <p className="text-gray-300 mb-4">
            <EditableText textKey="home.legal.p3" fallback="Наша помощь носит справочный и информационно-консультационный характер." />
          </p>
          <p className="text-gray-300 mb-4">
            <EditableText textKey="home.legal.p4" fallback="Мы не даём персонализированных медицинских рекомендаций или заключений, которые могут быть восприняты как оказание медицинских услуг." />
          </p>
          <p className="text-gray-300">
            <EditableText textKey="home.legal.p5" fallback="Мы информируем, объясняем и помогаем сориентироваться. При необходимости направляем к лицензированным специалистам по месту их работы." />
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6"><EditableText textKey="home.final_cta.title" fallback="Свяжитесь с нами анонимно" /></h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            <EditableText textKey="home.final_cta.text" fallback="Опишите ситуацию в удобном формате. Мы ответим и предложим понятный следующий шаг." />
          </p>
          <button
            onClick={() => onNavigate('booking')}
            className="bg-white text-blue-600 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl inline-flex items-center"
          >
            <EditableText textKey="home.final_cta.button" fallback="Оставить запрос" />
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
