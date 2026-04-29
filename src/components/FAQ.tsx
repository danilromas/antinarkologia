import { useState, ReactNode } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useSiteTexts } from '../lib/siteTexts';

interface FAQItem {
  question: string;
  answer: ReactNode;
}

const faqData: FAQItem[] = [
  {
    question: 'Конфиденциально ли это? Будут ли переданы мои данные?',
    answer: 'Да. Конфиденциальность — приоритет. Мы не передаем ваши данные в медицинские базы и не ставим на учет.'
  },
  {
    question: 'В каком формате проходят консультации?',
    answer: (
      <div className="space-y-4">
        <p>Онлайн: в мессенджере или созвоне. Обычно первый ответ можно получить быстро, без посещения клиники.</p>
      </div>
    )
  },
  {
    question: 'Какова стоимость консультации?',
    answer: (
      <div className="space-y-2">
        <p>Информационная консультация — 1000 руб.</p>
        <p>Сопровождение: 7 дней — 5000 руб, 1 месяц — 20000 руб, 3 месяца — 30000 руб, 5 месяцев — 50000 руб.</p>
        <p><strong>Это не медицинская услуга.</strong></p>
      </div>
    )
  },
  {
    question: 'Нужно ли мне предоставлять медицинские документы?',
    answer: 'Нет, документы не обязательны. Вы можете обратиться с вопросом в свободной форме.'
  },
  {
    question: 'Как быстро я могу попасть на консультацию?',
    answer: 'Обычно мы отвечаем в ближайшее время и согласуем удобный формат связи.'
  },
  {
    question: 'Вы назначаете лечение или ставите диагноз?',
    answer: 'Нет. В рамках проекта мы информируем, объясняем и помогаем с навигацией. При необходимости направляем к лицензированным специалистам.'
  },
  {
    question: 'Могут ли мои родственники участвовать в консультациях?',
    answer: 'Да. Мы отдельно поддерживаем родственников и помогаем выстроить безопасный план действий.'
  },
  {
    question: 'Что делать, если мне нужна экстренная помощь?',
    answer: 'Если есть угроза жизни или здоровью, сразу обратитесь в экстренные службы. Мы не заменяем неотложную медицинскую помощь.'
  }
];

export default function FAQ() {
  const { t } = useSiteTexts();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('faq.title', 'Часто задаваемые вопросы')}</h2>
          <p className="text-lg text-gray-600">
            {t('faq.subtitle', 'Короткие ответы о формате, стоимости и юридических границах проекта')}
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
                <span className="font-semibold text-gray-900 pr-4">{t(`faq.${index + 1}.question`, item.question)}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <div className="text-gray-700 leading-relaxed">{typeof item.answer === 'string' ? t(`faq.${index + 1}.answer`, item.answer) : item.answer}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
