import { Star, Quote } from 'lucide-react';
import { useSiteTexts } from '../lib/siteTexts';

interface Testimonial {
  name: string;
  initial: string;
  text: string;
  rating: number;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Александр К.',
    initial: 'А',
    text: 'Обратился в сложный период. Получил понятный разбор ситуации и конкретный план действий без давления и осуждения.',
    rating: 5,
    date: 'Январь 2025'
  },
  {
    name: 'Мария С.',
    initial: 'М',
    text: 'Для меня была критична анонимность. Все прошло спокойно и по делу: объяснили, куда обращаться и как не попасть к мошенникам.',
    rating: 5,
    date: 'Декабрь 2024'
  },
  {
    name: 'Дмитрий В.',
    initial: 'Д',
    text: 'Понравился уважительный тон и четкий процесс. Онлайн-формат сэкономил время, а маршрут действий стал понятным уже после первой консультации.',
    rating: 5,
    date: 'Ноябрь 2024'
  },
  {
    name: 'Елена П.',
    initial: 'Е',
    text: 'Обращалась за поддержкой для родственника. Помогли выстроить коммуникацию и по шагам объяснили, что делать дальше.',
    rating: 5,
    date: 'Октябрь 2024'
  }
];

export default function Testimonials() {
  const { t } = useSiteTexts();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('testimonials.title', 'Блок доверия')}</h2>
          <p className="text-lg text-gray-600">
            {t('testimonials.subtitle', 'Прозрачный процесс, уважительный подход и конфиденциальность')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative"
            >
              <Quote className="absolute top-4 right-4 w-12 h-12 text-blue-100" />
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl font-bold mr-4">
                  {testimonial.initial}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{t(`testimonials.${index + 1}.name`, testimonial.name)}</h4>
                  <div className="flex items-center mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">{t(`testimonials.${index + 1}.text`, testimonial.text)}</p>
              <p className="text-sm text-gray-500">{t(`testimonials.${index + 1}.date`, testimonial.date)}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-blue-50 rounded-full px-8 py-4">
            <p className="text-gray-700">
              {t('testimonials.recommendation', '98% клиентов рекомендуют формат консультаций и сопровождения')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
