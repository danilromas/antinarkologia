import { Shield, Users, Video, Award, Target, Brain, Heart, Lightbulb } from 'lucide-react';
import FAQ from '../components/FAQ';

interface AboutUsProps {
  onNavigate: (page: string) => void;
}

export default function AboutUs({ onNavigate }: AboutUsProps) {
  const advantages = [
    {
      icon: Shield,
      title: 'Полная конфиденциальность',
      description: 'Ваши данные защищены. Никакой постановки на учет, никаких рисков для ваших прав.'
    },
    {
      icon: Users,
      title: 'Опытные специалисты',
      description: 'Врачи-психиатры-наркологи, психологи, психотерапевты с многолетним опытом работы.'
    },
    {
      icon: Video,
      title: 'Гибкий формат',
      description: 'Онлайн-созвоны в удобное для вас время. Работаем из любой точки мира.'
    },
    {
      icon: Award,
      title: 'Фокус на правах пациента',
      description: 'Мы защищаем ваши интересы и работаем на основе уважения, свободы и осознанности.'
    }
  ];

  const methods = [
    {
      icon: Brain,
      title: 'Антикрейвинговая терапия',
      description: 'Научно обоснованный метод работы с тягой к веществам. Помогает понять механизмы зависимости и научиться управлять желаниями.'
    },
    {
      icon: Lightbulb,
      title: 'Когнитивно-смысловая терапия',
      description: 'Инновационный подход, разработанный нашими специалистами. Фокусируется на восстановлении смысла жизни и ценностей.'
    },
    {
      icon: Heart,
      title: 'Психотерапевтическая поддержка',
      description: 'Работа с глубинными причинами зависимости, травмами и эмоциональными сложностями.'
    },
    {
      icon: Target,
      title: 'Индивидуальный план',
      description: 'Каждый клиент получает персонализированную программу с учетом его особенностей, целей и возможностей.'
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 bg-[size:30px_30px]"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 leading-tight">О нас</h1>
          <p className="text-xl text-blue-100 leading-relaxed">
            Пространство для тех, кто ищет помощь без осуждения
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Наша философия</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-10 shadow-xl border border-blue-100 mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              АНТИНаркология — это пространство для тех, кто ищет помощь без осуждения.
              Мы избегаем стигмы, риска для прав и ненужной бюрократии. Наша команда помогает
              справляться с проблемами зависимостей через уважение, свободу и осознанность.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              В нашей работе мы используем современные методы, такие как антикрейвинговая терапия
              и когнитивно-смысловая терапия. Эти подходы помогают не только справиться с зависимостью,
              но и восстановить смысл жизни, вернуть контроль над своими решениями.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Мы верим, что каждый человек заслуживает профессиональной помощи без страха перед
              последствиями. Никакой постановки на учет, никаких ограничений прав — только
              квалифицированная поддержка в конфиденциальной обстановке.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl font-bold text-blue-600 mb-2">15+</div>
              <p className="text-gray-700 font-medium">Лет практики</p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
              <p className="text-gray-700 font-medium">Успешных случаев</p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl font-bold text-blue-600 mb-2">100%</div>
              <p className="text-gray-700 font-medium">Конфиденциальность</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Наши методы</h2>
            <p className="text-lg text-gray-600">
              Современные научно обоснованные подходы к работе с зависимостями
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {methods.map((method, index) => {
              const Icon = method.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-md">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{method.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{method.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Почему выбирают нас</h2>
            <p className="text-lg text-gray-600">
              Наши ключевые преимущества
            </p>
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
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{advantage.title}</h3>
                      <p className="text-gray-700 leading-relaxed">{advantage.description}</p>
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
          <h2 className="text-4xl font-bold text-white mb-6">Готовы начать?</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Познакомьтесь с нашими специалистами и выберите того, кто вам подходит
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('home')}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl"
            >
              Узнать о специалистах
            </button>
            <button
              onClick={() => onNavigate('booking')}
              className="bg-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-400 transition-all transform hover:scale-105 shadow-xl border-2 border-white/30"
            >
              Записаться сейчас
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
