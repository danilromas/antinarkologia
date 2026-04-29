import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import AboutCompany from './pages/AboutCompany';
import Booking from './pages/Booking';
import Offer from './pages/Offer';
import Admin from './pages/Admin';
import Cabinet from './pages/Cabinet';
import { useSiteTexts } from './lib/siteTexts';

type Page = 'home' | 'about' | 'company' | 'booking' | 'offer' | 'admin' | 'cabinet';

function App() {
  const { editMode, setEditMode, canEdit, authorizeEdit } = useSiteTexts();
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedSpecialistId, setSelectedSpecialistId] = useState<string | undefined>();
  const [showEditControls, setShowEditControls] = useState(false);

  const handleNavigate = (page: string, specialistId?: string) => {
    setCurrentPage(page as Page);
    if (specialistId) {
      setSelectedSpecialistId(specialistId);
    } else {
      setSelectedSpecialistId(undefined);
    }
    window.scrollTo(0, 0);
  };

  const handleToggleEditMode = () => {
    if (!canEdit) {
      const enteredPassword = window.prompt('Введите пароль администратора для редактирования текстов');
      if (!enteredPassword) {
        return;
      }
      const success = authorizeEdit(enteredPassword);
      if (!success) {
        window.alert('Неверный пароль');
        return;
      }
    }
    setEditMode(!editMode);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.altKey && event.code === 'KeyE') {
        event.preventDefault();
        setShowEditControls((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main>
        {currentPage === 'home' && <Home onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutUs onNavigate={handleNavigate} />}
        {currentPage === 'company' && <AboutCompany onNavigate={handleNavigate} />}
        {currentPage === 'booking' && <Booking preselectedSpecialistId={selectedSpecialistId} />}
        {currentPage === 'offer' && <Offer onNavigate={handleNavigate} />}
        {currentPage === 'admin' && <Admin />}
        {currentPage === 'cabinet' && <Cabinet />}
      </main>
      <Footer onNavigate={handleNavigate} />
      {showEditControls && (
        <button
          type="button"
          onClick={handleToggleEditMode}
          className={`fixed bottom-5 right-5 z-50 px-4 py-2 rounded-lg shadow-lg text-sm font-medium transition-colors ${
            editMode ? 'bg-amber-500 text-white hover:bg-amber-600' : 'bg-gray-900 text-white hover:bg-gray-800'
          }`}
        >
          {editMode ? 'Режим редактирования: ВКЛ' : 'Редактировать тексты'}
        </button>
      )}
    </div>
  );
}

export default App;
