import { FormEvent, useEffect, useState } from 'react';
import { Lock, LogIn, Database, CalendarClock } from 'lucide-react';
import { useSiteTexts } from '../lib/siteTexts';
import { BookingRequest } from '../types';
import { listNeonBookings, updateNeonBookingStatuses } from '../lib/neonBookings';

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'antinarkologia2025';

export default function Admin() {
  const { t } = useSiteTexts();
  const [password, setPassword] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [error, setError] = useState('');
  const [requests, setRequests] = useState<BookingRequest[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [updateInProgressId, setUpdateInProgressId] = useState<string | null>(null);

  const loadRequests = async () => {
    setIsLoading(true);
    try {
      const data = await listNeonBookings();
      setRequests(data);
    } catch (loadError) {
      console.error('Failed to load bookings from Neon', loadError);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthorized) {
      return;
    }
    loadRequests();
  }, [isAuthorized]);

  const handleLogin = (event: FormEvent) => {
    event.preventDefault();

    if (password === ADMIN_PASSWORD) {
      setIsAuthorized(true);
      setError('');
      return;
    }

    setError(t('admin.login.error_wrong_password', 'Неверный пароль'));
  };

  if (!isAuthorized) {
    return (
      <section className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('admin.login.title', 'Админ-панель')}</h1>
          <p className="text-gray-600 mb-6">{t('admin.login.subtitle', 'Введите пароль для просмотра заявок')}</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block">
              <span className="text-sm text-gray-700">{t('admin.login.password_label', 'Пароль')}</span>
              <div className="relative mt-2">
                <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  placeholder={t('admin.login.password_placeholder', 'Введите пароль')}
                  required
                />
              </div>
            </label>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
            >
              <LogIn className="w-4 h-4 mr-2" />
              {t('admin.login.button', 'Войти')}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{t('admin.requests.title', 'Заявки')}</h1>
            </div>
            <button
              type="button"
              onClick={loadRequests}
              className="inline-flex items-center justify-center px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              {t('admin.requests.refresh_button', 'Обновить')}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Database className="w-5 h-5 mr-2 text-blue-600" />
            {t('admin.requests.json_title', 'JSON формат')}
          </h2>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-xs sm:text-sm overflow-auto">
            {JSON.stringify(requests, null, 2)}
          </pre>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requests.map((item) => (
            <article key={item.id} className="bg-white rounded-xl shadow p-5">
              <h3 className="font-semibold text-gray-900 mb-2">{item.name}</h3>
              <p className="text-sm text-gray-600 mb-1">{item.email}</p>
              <p className="text-sm text-gray-600 mb-3">{item.phone || t('admin.requests.phone_empty', 'Телефон не указан')}</p>
              <p className="text-gray-700 mb-3">{item.description || t('admin.requests.description_empty', 'Без описания')}</p>
              <p className="text-sm text-blue-700 flex items-center">
                <CalendarClock className="w-4 h-4 mr-1" />
                {item.date} {item.time}
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="text-sm text-gray-700">
                  Статус заявки
                  <select
                    className="mt-1 w-full border rounded-md px-2 py-1"
                    value={item.status ?? 'new'}
                    onChange={async (event) => {
                      const nextStatus = event.target.value as NonNullable<BookingRequest['status']>;
                      setUpdateInProgressId(item.id);
                      setRequests((prev) =>
                        prev.map((row) =>
                          row.id === item.id ? { ...row, status: nextStatus } : row
                        )
                      );
                      try {
                        await updateNeonBookingStatuses(item.id, nextStatus, item.paymentStatus ?? 'unpaid');
                      } finally {
                        setUpdateInProgressId(null);
                      }
                    }}
                    disabled={updateInProgressId === item.id}
                  >
                    <option value="new">Новая</option>
                    <option value="in_progress">В работе</option>
                    <option value="completed">Завершена</option>
                    <option value="cancelled">Отменена</option>
                  </select>
                </label>
                <label className="text-sm text-gray-700">
                  Оплата
                  <select
                    className="mt-1 w-full border rounded-md px-2 py-1"
                    value={item.paymentStatus ?? 'unpaid'}
                    onChange={async (event) => {
                      const nextPaymentStatus = event.target.value as NonNullable<BookingRequest['paymentStatus']>;
                      setUpdateInProgressId(item.id);
                      setRequests((prev) =>
                        prev.map((row) =>
                          row.id === item.id ? { ...row, paymentStatus: nextPaymentStatus } : row
                        )
                      );
                      try {
                        await updateNeonBookingStatuses(item.id, item.status ?? 'new', nextPaymentStatus);
                      } finally {
                        setUpdateInProgressId(null);
                      }
                    }}
                    disabled={updateInProgressId === item.id}
                  >
                    <option value="unpaid">Не оплачено</option>
                    <option value="paid">Оплачено</option>
                  </select>
                </label>
              </div>
            </article>
          ))}
        </div>

        {isLoading && (
          <p className="text-center text-gray-500">Загрузка заявок...</p>
        )}

        {requests.length === 0 && (
          <p className="text-center text-gray-500">{t('admin.requests.empty_state', 'Пока нет заявок. Отправьте заявку через форму записи.')}</p>
        )}
      </div>
    </section>
  );
}
