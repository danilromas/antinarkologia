import { Calendar, Building2, Target, Users as UsersIcon } from 'lucide-react';
import SpecialistCard from '../components/SpecialistCard';
import Awards from '../components/Awards';
import { specialists } from '../data/specialists';

interface AboutCompanyProps {
  onNavigate: (page: string, specialistId?: string) => void;
}

export default function AboutCompany({ onNavigate }: AboutCompanyProps) {
  const milestones = [
    {
      year: '2023',
      title: 'Запуск проекта',
      description: 'Создание платформы для конфиденциальной наркологической помощи'
    },
    {
      year: '2023',
      title: 'Первые 100 клиентов',
      description: 'Успешное начало работы и положительные отзывы'
    },
    {
      year: '2024',
      title: 'Расширение команды',
      description: 'Привлечение дополнительных специалистов высшей категории'
    },
    {
      year: '2025',
      title: 'Более 500 консультаций',
      description: 'Продолжаем помогать людям по всей России'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Наша цель',
      description: 'Сделать профессиональную наркологическую помощь доступной без риска стигматизации и потери прав.'
    },
    {
      icon: UsersIcon,
      title: 'Наш подход',
      description: 'Индивидуальная работа с каждым клиентом на основе уважения, свободы выбора и осознанности.'
    },
    {
      icon: Building2,
      title: 'Наша структура',
      description: 'Независимая организация без связи с государственными медицинскими учреждениями.'
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 bg-[size:30px_30px]"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 leading-tight">О компании</h1>
          <p className="text-xl text-blue-100 leading-relaxed">
            Независимый проект на принципах гуманности и профессионализма
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Кто мы</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-10 shadow-xl border border-blue-100 mb-16">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              АНТИНаркология — независимый проект, основанный на принципах гуманности и профессионализма.
              Мы объединяем экспертов с многолетним опытом, чтобы предоставить альтернативу
              традиционной системе.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Наша миссия — обеспечение беспрепятственного доступа к высококвалифицированным специалистам
              в области аддиктологии, минуя сложные бюрократические процедуры, а также преодоление
              стигматизации и дезинформации, связанных с проблемой наркотической зависимости.
              Мы создаем безопасное пространство, где можно получить поддержку и вернуть контроль над своей жизнью.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg transform hover:rotate-6 transition-transform">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">История развития</h2>
            <p className="text-lg text-gray-600">
              Путь от идеи до работающего проекта
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200 hidden md:block"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1"></div>
                  <div className="relative z-10">
                    <div className="bg-blue-600 text-white w-20 h-20 rounded-full flex items-center justify-center shadow-lg font-bold text-lg">
                      <Calendar className="w-8 h-8" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-blue-100">
                      <div className="text-blue-600 font-bold text-2xl mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{milestone.title}</h3>
                      <p className="text-gray-700">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Awards />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Наша команда</h2>
            <p className="text-lg text-gray-600">
              Опытные специалисты, которым вы можете доверять
            </p>
          </div>
          <div className="space-y-8">
            {specialists.map(specialist => (
              <SpecialistCard
                key={specialist.id}
                specialist={specialist}
                onBook={(id) => onNavigate('booking', id)}
                detailed={true}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Начните путь к изменениям</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Запишитесь на консультацию с одним из наших специалистов и получите профессиональную поддержку
          </p>
          <button
            onClick={() => onNavigate('booking')}
            className="bg-white text-blue-600 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl"
          >
            Записаться на консультацию
          </button>
        </div>
      </section>
    </div>
  );
}
