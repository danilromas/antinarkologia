interface OfferProps {
  onNavigate: (page: string) => void;
}

import { useSiteTexts } from '../lib/siteTexts';
import EditableText from '../components/EditableText';

export default function Offer({ onNavigate }: OfferProps) {
  const { t } = useSiteTexts();
  const offerText = t('offer.body', '');

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3"><EditableText textKey="offer.title" fallback="Договор-оферта" /></h1>
          <p className="text-gray-600">
            <EditableText textKey="offer.subtitle" fallback="Публичная оферта об оказании информационно-консультационных услуг." />
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href="/docs/offer.docx"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 text-white px-5 py-3 font-semibold hover:bg-blue-700 transition-colors"
              download
            >
              <EditableText textKey="offer.download_button" fallback="Скачать оферту (.docx)" />
            </a>
            <button
              onClick={() => onNavigate('booking')}
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-900 px-5 py-3 font-semibold hover:bg-gray-50 transition-colors"
            >
              <EditableText textKey="offer.request_button" fallback="Оставить запрос" />
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <pre className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800">
            <EditableText textKey="offer.body" fallback={offerText} />
          </pre>
        </div>
      </section>
    </div>
  );
}

