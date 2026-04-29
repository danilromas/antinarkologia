import { useState } from 'react';
import { Menu, X, Shield } from 'lucide-react';
import EditableText from './EditableText';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', key: 'header.nav.home', fallback: 'Главная' },
    { id: 'about', key: 'header.nav.about', fallback: 'О нас' },
    { id: 'company', key: 'header.nav.company', fallback: 'О компании' },
    { id: 'offer', key: 'header.nav.offer', fallback: 'Оферта' },
    { id: 'booking', key: 'header.nav.booking', fallback: 'Запись' },
    { id: 'cabinet', key: 'header.nav.cabinet', fallback: 'Кабинет' },
    { id: 'admin', key: 'header.nav.admin', fallback: 'Админ' }
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <Shield className="w-8 h-8 text-blue-600" />
            <EditableText textKey="header.brand" fallback="АНТИНаркология" as="span" className="text-xl font-semibold text-gray-900" />
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'text-blue-600'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                <EditableText textKey={item.key} fallback={item.fallback} />
              </button>
            ))}
            <button
              onClick={() => onNavigate('booking')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <EditableText textKey="header.cta.book" fallback="Записаться" />
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 text-sm font-medium ${
                  currentPage === item.id
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <EditableText textKey={item.key} fallback={item.fallback} />
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate('booking');
                setMobileMenuOpen(false);
              }}
              className="w-full mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <EditableText textKey="header.cta.book" fallback="Записаться" />
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
