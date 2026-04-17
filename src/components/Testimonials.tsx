import { Star, Quote } from 'lucide-react';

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
    text: 'Обратился в сложной ситуации, когда традиционные методы не помогали. Специалисты АНТИНаркологии помогли найти выход без давления и осуждения. Очень благодарен за поддержку.',
    rating: 5,
    date: 'Январь 2025'
  },
  {
    name: 'Мария С.',
    initial: 'М',
    text: 'Важно было сохранить конфиденциальность, и здесь это действительно гарантировали. Работа со специалистом помогла восстановить контроль над жизнью. Рекомендую всем, кто ищет помощь.',
    rating: 5,
    date: 'Декабрь 2024'
  },
  {
    name: 'Дмитрий В.',
    initial: 'Д',
    text: 'Профессиональный подход и внимательное отношение. Ни разу не почувствовал стигмы или осуждения. Консультации онлайн очень удобны, не нужно никуда ехать.',
    rating: 5,
    date: 'Ноябрь 2024'
  },
  {
    name: 'Елена П.',
    initial: 'Е',
    text: 'Обращалась за помощью для близкого человека. Специалисты помогли найти правильный подход и поддержали на всех этапах. Очень ценю их работу и человечность.',
    rating: 5,
    date: 'Октябрь 2024'
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Отзывы наших клиентов</h2>
          <p className="text-lg text-gray-600">
            Истории людей, которым мы помогли вернуть контроль над жизнью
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
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <div className="flex items-center mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">{testimonial.text}</p>
              <p className="text-sm text-gray-500">{testimonial.date}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-blue-50 rounded-full px-8 py-4">
            <p className="text-gray-700">
              <span className="font-bold text-blue-600 text-2xl">98%</span> клиентов рекомендуют наши услуги
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
