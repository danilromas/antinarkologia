import { Mail, Phone, Lock, Shield } from 'lucide-react';

export default function Footer() {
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
              Профессиональная помощь без стигмы и бюрократии. Конфиденциально и уважительно.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Контакты</h3>
            <div className="space-y-3">
              <a href="mailto:info@antinarkologiya.ru" className="flex items-center space-x-2 text-sm hover:text-blue-400 transition-colors">
                <Mail className="w-4 h-4" />
                <span>info@antinarkologiya.ru</span>
              </a>
              <a href="tel:+7XXXXXXXXXX" className="flex items-center space-x-2 text-sm hover:text-blue-400 transition-colors">
                <Phone className="w-4 h-4" />
                <span>+7 (XXX) XXX-XX-XX</span>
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
                <p className="text-gray-400 ml-6">Да, 100%. Ваши данные защищены.</p>
              </div>
              <div>
                <p className="font-medium text-white">Формат консультаций?</p>
                <p className="text-gray-400">Онлайн-созвоны в удобное время.</p>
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
