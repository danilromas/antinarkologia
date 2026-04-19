import { Award, GraduationCap, BookOpen, TrendingUp } from 'lucide-react';

export default function Awards() {
  const achievements = [
    {
      icon: Award,
      title: 'Специалисты высшей категории',
      description: 'Команда с большим практическим опытом работы в сложных случаях'
    },
    {
      icon: GraduationCap,
      title: 'Международный опыт',
      description: 'Практика и обмен опытом с коллегами из США, Канады, Австрии и других стран'
    },
    {
      icon: BookOpen,
      title: 'Ключевые проекты в Крыму',
      description: 'Участие во внедрении программ реабилитации и системной помощи'
    },
    {
      icon: TrendingUp,
      title: 'Образование и ВОЗ-практики',
      description: 'Работа в образовательных инициативах и проектах, связанных с подходами ВОЗ'
    }
  ];

  const certificates = [
    { title: 'Документ о профильной квалификации', year: 'по запросу' },
    { title: 'Подтверждение участия в международных программах', year: 'по запросу' },
    { title: 'Материалы образовательных проектов', year: 'по запросу' },
    { title: 'Подтверждения практического опыта', year: 'по запросу' }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Наши достижения</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Факты, которые укрепляют доверие к проекту и команде
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">
                  {achievement.title}
                </h3>
                <p className="text-sm text-gray-600 text-center">{achievement.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Подтверждение компетенций
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 p-6 bg-gradient-to-r from-blue-50 to-white rounded-lg border border-blue-100 hover:border-blue-300 transition-colors"
              >
                <div className="bg-blue-600 text-white w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 font-bold">
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{cert.title}</h4>
                  <p className="text-sm text-gray-600">Доступно: {cert.year}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-8">
            Подробные подтверждения квалификации предоставляются по запросу
          </p>
          <div className="mt-6 flex justify-center">
            <button className="px-8 py-3 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors shadow-md">
              узнать больше
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
