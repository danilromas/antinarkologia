import { Mail, Phone, Lock, Shield, FileText } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="w-6 h-6 text-blue-400" />
              <span className="text-xl font-semibold text-white">АНТИНаркология</span>
            </div>
            <p className="text-sm text-gray-400">
              Информационно-консультационный проект. Не клиника и не медицинская услуга.
            </p>
            <div className="mt-4">
              {onNavigate ? (
                <button
                  onClick={() => onNavigate('offer')}
                  className="inline-flex items-center text-sm text-blue-300 hover:text-blue-200 transition-colors"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Договор-оферта
                </button>
              ) : (
                <a
                  href="/docs/offer.docx"
                  className="inline-flex items-center text-sm text-blue-300 hover:text-blue-200 transition-colors"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Договор-оферта
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Контакты</h3>
            <div className="space-y-3">
              <a href="mailto:info@antinarkologiya.ru" className="flex items-center space-x-2 text-sm hover:text-blue-400 transition-colors">
                <Mail className="w-4 h-4" />
                <span>info@antinarkologiya.ru</span>
              </a>
              <a href="tel:+79787261058" className="flex items-center space-x-2 text-sm hover:text-blue-400 transition-colors">
                <Phone className="w-4 h-4" />
                <span>+7 978 726 1058</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">FAQ</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium text-white flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>Конфиденциально ли?</span>
                </p>
                <p className="text-gray-400 ml-6">Да. Анонимность и защита данных — приоритет.</p>
              </div>
              <div>
                <p className="font-medium text-white">Что важно юридически?</p>
                <p className="text-gray-400">Проект не ставит диагноз и не назначает лечение.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© 2025 АНТИНаркология. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
