import { Shield, Users, Video, Award, Target } from 'lucide-react';
import FAQ from '../components/FAQ';
import EditableText from '../components/EditableText';

interface AboutUsProps {
  onNavigate: (page: string) => void;
}

export default function AboutUs({ onNavigate }: AboutUsProps) {
  const advantages = [
    {
      icon: Shield,
      titleKey: 'about.advantages.1.title',
      titleFallback: 'Полная конфиденциальность',
      descriptionKey: 'about.advantages.1.text',
      descriptionFallback: 'Ваши данные защищены. Никакой постановки на учет, никаких рисков для ваших прав.'
    },
    {
      icon: Users,
      titleKey: 'about.advantages.2.title',
      titleFallback: 'Опытные специалисты',
      descriptionKey: 'about.advantages.2.text',
      descriptionFallback: 'Врачи-психиатры-наркологи, психологи, психотерапевты с многолетним опытом работы.'
    },
    {
      icon: Video,
      titleKey: 'about.advantages.3.title',
      titleFallback: 'Гибкий формат',
      descriptionKey: 'about.advantages.3.text',
      descriptionFallback: 'Онлайн-созвоны в удобное для вас время. Работаем из любой точки мира.'
    },
    {
      icon: Award,
      titleKey: 'about.advantages.4.title',
      titleFallback: 'Фокус на правах пациента',
      descriptionKey: 'about.advantages.4.text',
      descriptionFallback: 'Мы защищаем ваши интересы и работаем на основе уважения, свободы и осознанности.'
    }
  ];

  const principles = [
    {
      icon: Target,
      titleKey: 'about.principles.1.title',
      titleFallback: 'Простота доступа',
      descriptionKey: 'about.principles.1.text',
      descriptionFallback: 'Прямая связь с экспертами без очередей, регистратуры и лишних документов.'
    },
    {
      icon: Shield,
      titleKey: 'about.principles.2.title',
      titleFallback: 'Анонимность и отсутствие стигмы',
      descriptionKey: 'about.principles.2.text',
      descriptionFallback: 'Конфиденциальность — приоритет. Уважительное отношение без осуждения.'
    },
    {
      icon: Users,
      titleKey: 'about.principles.3.title',
      titleFallback: 'Командный подход',
      descriptionKey: 'about.principles.3.text',
      descriptionFallback: 'Врачи, психологи, юристы и другие специалисты работают вместе как команда.'
    },
    {
      icon: Award,
      titleKey: 'about.principles.4.title',
      titleFallback: 'Ориентация на доказательную науку',
      descriptionKey: 'about.principles.4.text',
      descriptionFallback: 'Мы опираемся на современную научную базу и помогаем отличать реальную помощь от мошенников.'
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 bg-[size:30px_30px]"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 leading-tight"><EditableText textKey="about.hero.title" fallback="О нас" /></h1>
          <p className="text-xl text-blue-100 leading-relaxed">
            <EditableText textKey="about.hero.subtitle" fallback="Пространство для тех, кто ищет помощь без осуждения" />
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4"><EditableText textKey="about.philosophy.title" fallback="Наша философия" /></h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-10 shadow-xl border border-blue-100 mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              <EditableText textKey="about.philosophy.p1" fallback="«АНТИНАРКОЛОГИЯ» — не медицинская организация и не клиника. Это независимый информационно-консультационный проект, созданный пациентами для пациентов. Наша цель — облегчить доступ к профессионалам (врачам, психологам, юристам и др.) без бюрократических преград." />
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              <EditableText textKey="about.philosophy.p2" fallback="Мы не занимаемся диагностикой, лечением или профилактикой заболеваний. Мы информируем, объясняем и помогаем сориентироваться: где найти помощь, как понять проблему и какие шаги предпринять. При необходимости направляем к лицензированным специалистам." />
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              <EditableText textKey="about.philosophy.p3" fallback="Название «АНТИНАРКОЛОГИЯ» — маркетинговый ход, а не призыв к отрицанию медицины. Мы дополняем существующую систему, давая быстрый и безопасный доступ к информации и экспертному мнению." />
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl font-bold text-blue-600 mb-2">15+</div>
              <p className="text-gray-700 font-medium"><EditableText textKey="about.stats.years_label" fallback="Лет практики" /></p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
              <p className="text-gray-700 font-medium"><EditableText textKey="about.stats.cases_label" fallback="Успешных случаев" /></p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl font-bold text-blue-600 mb-2">100%</div>
              <p className="text-gray-700 font-medium"><EditableText textKey="about.stats.confidentiality_label" fallback="Конфиденциальность" /></p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4"><EditableText textKey="about.principles.title" fallback="Ключевые принципы" /></h2>
            <p className="text-lg text-gray-600"><EditableText textKey="about.principles.subtitle" fallback="То, на чем держится проект" /></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-md">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3"><EditableText textKey={item.titleKey} fallback={item.titleFallback} /></h3>
                  <p className="text-gray-700 leading-relaxed"><EditableText textKey={item.descriptionKey} fallback={item.descriptionFallback} /></p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4"><EditableText textKey="about.advantages.title" fallback="Почему выбирают нас" /></h2>
            <p className="text-lg text-gray-600"><EditableText textKey="about.advantages.subtitle" fallback="Наши ключевые преимущества" /></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-100"
                >
                  <div className="flex items-start">
                    <div className="bg-blue-600 p-4 rounded-xl mr-6 flex-shrink-0">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3"><EditableText textKey={advantage.titleKey} fallback={advantage.titleFallback} /></h3>
                      <p className="text-gray-700 leading-relaxed"><EditableText textKey={advantage.descriptionKey} fallback={advantage.descriptionFallback} /></p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FAQ />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6"><EditableText textKey="about.final_cta.title" fallback="Готовы начать?" /></h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            <EditableText textKey="about.final_cta.text" fallback="Познакомьтесь с нашими специалистами и выберите того, кто вам подходит" />
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('home')}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl"
            >
              <EditableText textKey="about.final_cta.button1" fallback="Узнать о специалистах" />
            </button>
            <button
              onClick={() => onNavigate('booking')}
              className="bg-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-400 transition-all transform hover:scale-105 shadow-xl border-2 border-white/30"
            >
              <EditableText textKey="about.final_cta.button2" fallback="Записаться сейчас" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
