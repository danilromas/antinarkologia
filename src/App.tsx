import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import AboutCompany from './pages/AboutCompany';
import Booking from './pages/Booking';

type Page = 'home' | 'about' | 'company' | 'booking';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedSpecialistId, setSelectedSpecialistId] = useState<string | undefined>();

  const handleNavigate = (page: string, specialistId?: string) => {
    setCurrentPage(page as Page);
    if (specialistId) {
      setSelectedSpecialistId(specialistId);
    } else {
      setSelectedSpecialistId(undefined);
    }
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main>
        {currentPage === 'home' && <Home onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutUs onNavigate={handleNavigate} />}
        {currentPage === 'company' && <AboutCompany onNavigate={handleNavigate} />}
        {currentPage === 'booking' && <Booking preselectedSpecialistId={selectedSpecialistId} />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
