import { MapPin } from 'lucide-react';
import { Specialist } from '../types';
import { useSiteTexts } from '../lib/siteTexts';

interface SpecialistCardProps {
  specialist: Specialist;
  onBook: (specialistId: string) => void;
  detailed?: boolean;
}

export default function SpecialistCard({ specialist, onBook, detailed = false }: SpecialistCardProps) {
  const { t } = useSiteTexts();
  const prefix = `specialists.${specialist.id}`;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className={`${detailed ? 'md:flex' : ''}`}>
        <div className={`${detailed ? 'md:w-1/3' : ''}`}>
          <img
            src={specialist.imageUrl}
            alt={specialist.name}
            className="w-full h-64 object-cover"
          />
        </div>
        <div className={`p-6 ${detailed ? 'md:w-2/3' : ''}`}>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{t(`${prefix}.name`, specialist.name)}</h3>
          <p className="text-blue-600 font-medium mb-1">{t(`${prefix}.title`, specialist.title)}</p>
          <p className="text-sm text-gray-500 mb-2">{t(`${prefix}.experience`, specialist.experience)}</p>
          <div className="flex items-center text-gray-600 text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{t(`${prefix}.location`, specialist.location)}</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {specialist.specialties.map((item, index) => (
              <span key={item} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                {t(`${prefix}.specialty.${index + 1}`, item)}
              </span>
            ))}
          </div>
          <p className="text-gray-700 mb-6">
            {detailed
              ? t(`${prefix}.full_bio`, specialist.fullBio)
              : t(`${prefix}.description`, specialist.description)}
          </p>
          {specialist.isAnonymous && (
            <p className="text-xs text-gray-500 mb-3">
              {t(
                'specialists.card.anonymous_note',
                'Специалист участвует анонимно. Мы сохраняем конфиденциальность как клиентов, так и команды. Это часть принципа: «сделай доброе дело и пусть об этом никто не узнает».'
              )}
            </p>
          )}
          {specialist.photoStatus !== 'real' && (
            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-3 py-2 mb-4">
              {t('specialists.card.photo_temp_note', 'Фото временное. Для публикации необходимо заменить на реальное фото специалиста.')}
            </p>
          )}
          <button
            onClick={() => onBook(specialist.id)}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {t('specialists.card.book_button', 'Записаться к этому специалисту')}
          </button>
        </div>
      </div>
    </div>
  );
}
