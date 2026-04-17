import { Heart, Shield, Users, Video, Lock, UserCheck, Clock, Award as AwardIcon, ArrowRight } from 'lucide-react';
import heroBg from '../hero-bg.jpg';
import SpecialistCard from '../components/SpecialistCard';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import Awards from '../components/Awards';
import FAQ from '../components/FAQ';
import { specialists } from '../data/specialists';

interface HomeProps {
  onNavigate: (page: string, specialistId?: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="min-h-screen">
      <section
        className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-grid-white/5 bg-[size:30px_30px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20"></div>
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6">
            <span className="bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
              100% конфиденциально
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 animate-fade-in leading-tight">
            Добро пожаловать в<br />АНТИНаркологию
          </h1>
          <p className="text-xl text-blue-100 mb-6 max-w-3xl mx-auto leading-relaxed">
            Профессиональная помощь.
            Конфиденциально, уважительно, без бюрократии и риска для ваших прав.
          </p>
          <p className="text-lg text-blue-50 mb-10 max-w-3xl mx-auto leading-relaxed">
            Моему общению с врачом не нужны посредники, больницы, регистратуры, истории болезни.
            Мы даём советы, которые могут изменить всё.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('booking')}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center"
            >
              Записаться на консультацию
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="bg-blue-500/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-500/30 transition-all border-2 border-white/30"
            >
              Узнать больше
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Наша миссия</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Обеспечение беспрепятственного доступа к высококвалифицированным специалистам в области аддиктологии,
              минуя сложные бюрократические процедуры, а также преодоление стигматизации и дезинформации,
              связанных с проблемой наркотической зависимости.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-10 shadow-lg mb-12 border border-blue-100">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Мы — альтернатива официальной наркологии. Получайте квалифицированные советы от экспертов
              в ситуациях, связанных с наркологией и зависимостями, сохраняя приватность и права.
              Мы здесь, чтобы поддержать вас в трудную минуту.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Наш подход основан на принципах уважения, свободы и осознанности. Никакой постановки на учет,
              никаких ограничений прав — только профессиональная помощь в безопасной среде.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Конфиденциальность</h3>
              <p className="text-sm text-gray-600">100% защита данных и полная анонимность</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Профессионалы</h3>
              <p className="text-sm text-gray-600">Опытные специалисты с высшей квалификацией</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Video className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Онлайн-формат</h3>
              <p className="text-sm text-gray-600">Удобные созвоны из любой точки мира</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Без стигмы</h3>
              <p className="text-sm text-gray-600">Уважение, понимание и поддержка</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Почему выбирают нас</h2>
            <p className="text-lg text-gray-600">
              Мы создали безопасное пространство для получения профессиональной помощи
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <Lock className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Никаких записей</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Ваши данные не попадают в медицинские базы. Никакой постановки на учет,
                никаких рисков для получения водительских прав или других документов.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <UserCheck className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Индивидуальный подход</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Каждый случай уникален. Мы подбираем методы работы под ваши конкретные
                потребности и цели, уважая ваш темп и готовность к изменениям.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Гибкий график</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Консультации в удобное для вас время. Онлайн-формат позволяет получить
                помощь без отрыва от работы и личных дел.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Stats />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Наши специалисты</h2>
            <p className="text-lg text-gray-600">
              Команда профессионалов с многолетним опытом и современными подходами
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialists.map(specialist => (
              <SpecialistCard
                key={specialist.id}
                specialist={specialist}
                onBook={(id) => onNavigate('booking', id)}
              />
            ))}
          </div>
        </div>
      </section>

      <Awards />

      <Testimonials />

      <FAQ />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Готовы начать изменения?</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Первый шаг — самый важный. Первая консультация — БЕСПЛАТНО.
            Запишитесь и получите профессиональную поддержку без осуждения и риска для ваших прав.
          </p>
          <button
            onClick={() => onNavigate('booking')}
            className="bg-white text-blue-600 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl inline-flex items-center"
          >
            Записаться на консультацию
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
