import { useState, ReactNode } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: ReactNode;
}

const faqData: FAQItem[] = [
  {
    question: 'Конфиденциально ли это? Будут ли переданы мои данные?',
    answer: 'Да, абсолютно конфиденциально. Мы гарантируем 100% защиту ваших персональных данных. Информация о консультациях не передается третьим лицам, государственным органам или медицинским учреждениям. Никакой постановки на учет.'
  },
  {
    question: 'В каком формате проходят консультации?',
    answer: (
      <div className="space-y-4">
        <p>
          Все консультации проходят в формате онлайн-созвонов через безопасные платформы связи. Вы можете получить
          помощь из любой точки мира в удобное для вас время.
        </p>
        <div className="rounded-xl overflow-hidden shadow-md border border-gray-200 bg-black/5">
          <div className="aspect-video">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/XXXXXXXXXXX"
              title="В каком формате проходят консультации"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    )
  },
  {
    question: 'Какова стоимость консультации?',
    answer: (
      <div className="space-y-2">
        <p>
          Стоимость консультации зависит от специалиста и формата работы. Детали обсуждаются индивидуально при записи.
        </p>
        <p>
          <strong>Первая консультация — БЕСПЛАТНО</strong> для первичной оценки ситуации и выбора оптимального формата
          помощи.
        </p>
      </div>
    )
  },
  {
    question: 'Нужно ли мне предоставлять медицинские документы?',
    answer: 'Нет, медицинские документы не требуются. Мы работаем на основе вашего запроса и готовы помочь независимо от наличия или отсутствия официальных диагнозов.'
  },
  {
    question: 'Как быстро я могу попасть на консультацию?',
    answer: 'Обычно консультацию можно назначить в течение 1-3 дней. В срочных случаях мы стараемся организовать встречу в ближайшее доступное время.'
  },
  {
    question: 'Какие методы терапии вы используете?',
    answer: 'Мы применяем современные научно обоснованные методы: антикрейвинговую терапию, когнитивно-смысловую терапию, психотерапию. Подход подбирается индивидуально под каждого клиента.'
  },
  {
    question: 'Могут ли мои родственники участвовать в консультациях?',
    answer: 'Да, участие близких возможно и часто приветствуется, если это помогает в процессе работы. Формат обсуждается индивидуально с вашим специалистом.'
  },
  {
    question: 'Что делать, если мне нужна экстренная помощь?',
    answer: 'При экстренных ситуациях свяжитесь с нами по телефону или email, указав характер срочности. Мы постараемся организовать консультацию в кратчайшие сроки.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Часто задаваемые вопросы</h2>
          <p className="text-lg text-gray-600">
            Ответы на самые распространенные вопросы о наших услугах
          </p>
        </div>
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden hover:border-blue-300 transition-colors"
            >
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full px-6 py-4 flex justify-between items-center text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">{item.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <div className="text-gray-700 leading-relaxed">{item.answer}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
