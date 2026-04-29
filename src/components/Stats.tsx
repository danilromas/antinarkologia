import { Users, Clock, Award, TrendingUp } from 'lucide-react';
import { useSiteTexts } from '../lib/siteTexts';

export default function Stats() {
  const { t } = useSiteTexts();
  const stats = [
    {
      icon: Users,
      value: t('stats.1.value', '500+'),
      label: t('stats.1.label', 'Довольных клиентов')
    },
    {
      icon: Clock,
      value: t('stats.2.value', '15+'),
      label: t('stats.2.label', 'Лет опыта')
    },
    {
      icon: Award,
      value: t('stats.3.value', '100% конфиденциально'),
      label: t('stats.3.label', 'Полная защита ваших данных')
    },
    {
      icon: TrendingUp,
      value: t('stats.4.value', '85%'),
      label: t('stats.4.label', 'Успешных результатов')
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-700 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/10 bg-[size:20px_20px]"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className="bg-white/10 backdrop-blur-sm w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-blue-100 text-sm font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
