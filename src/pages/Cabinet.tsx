import { useEffect, useMemo, useState } from 'react';
import EditableText from '../components/EditableText';
import { useSiteTexts } from '../lib/siteTexts';
import { listNeonBookingsByEmail } from '../lib/neonBookings';
import { getClientProfileById, loginClient, updateClientProfile, ClientAccount } from '../lib/neonClients';
import { BookingRequest } from '../types';

type CabinetTab = 'profile' | 'bookings' | 'payments';

export default function Cabinet() {
  const { t } = useSiteTexts();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const [client, setClient] = useState<ClientAccount | null>(null);
  const [loading, setLoading] = useState(false);

  const [tab, setTab] = useState<CabinetTab>('bookings');
  const [bookings, setBookings] = useState<BookingRequest[]>([]);

  useEffect(() => {
    const savedEmail = localStorage.getItem('antinarkologia_client_email');
    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  const loadBookings = async (clientEmail: string) => {
    const data = await listNeonBookingsByEmail(clientEmail);
    setBookings(data);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const acc = await loginClient(email.trim().toLowerCase(), password);
      setClient(acc);
      localStorage.setItem('antinarkologia_client_email', acc.email);
      await loadBookings(acc.email);
    } catch (e2) {
      setError(t('cabinet.login.error', 'Неверный email или пароль'));
    } finally {
      setLoading(false);
    }
  };

  const paymentText = useMemo(() => {
    return {
      unpaid: t('cabinet.payment.status.unpaid', 'Не оплачено'),
      paid: t('cabinet.payment.status.paid', 'Оплачено')
    };
  }, [t]);

  const bookingStatusText = useMemo(() => {
    return {
      new: 'Новая',
      in_progress: 'В работе',
      completed: 'Завершена',
      cancelled: 'Отменена'
    } as const;
  }, []);

  const paymentBookings = useMemo(() => {
    return bookings.filter((b) => b.paymentStatus === 'paid');
  }, [bookings]);

  const ProfilePanel = ({ client }: { client: ClientAccount }) => {
    const [fullName, setFullName] = useState(client.fullName ?? '');
    const [phone, setPhone] = useState(client.phone ?? '');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
      setFullName(client.fullName ?? '');
      setPhone(client.phone ?? '');
    }, [client]);

    const onSave = async () => {
      setSaving(true);
      try {
        await updateClientProfile(client.id, { fullName: fullName.trim(), phone: phone.trim() });
        const refreshed = await getClientProfileById(client.id);
        setClient(refreshed);
      } finally {
        setSaving(false);
      }
    };

    return (
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          <EditableText textKey="cabinet.nav.profile" fallback="Личные данные" />
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <EditableText textKey="cabinet.profile.full_name_label" fallback="Имя" />
            </label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <EditableText textKey="cabinet.profile.phone_label" fallback="Телефон" />
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
            />
          </div>

          <button
            type="button"
            onClick={onSave}
            disabled={saving}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-blue-300"
          >
            <EditableText textKey="cabinet.profile.save_button" fallback="Сохранить" />
          </button>
        </div>
      </div>
    );
  };

  if (!client) {
    return (
      <section className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            <EditableText textKey="cabinet.login.title" fallback="Личный кабинет" />
          </h1>
          <p className="text-gray-600 mb-6">
            <EditableText textKey="cabinet.login.subtitle" fallback="Войдите, чтобы посмотреть ваши заявки и оплату" />
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <EditableText textKey="cabinet.login.email_label" fallback="Email" />
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                placeholder={t('cabinet.login.email_placeholder', 'your@email.com')}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <EditableText textKey="cabinet.login.password_label" fallback="Пароль" />
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                placeholder={t('cabinet.login.password_placeholder', 'Введите пароль')}
                required
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-blue-300 inline-flex items-center justify-center"
            >
              <EditableText textKey="cabinet.login.button" fallback="Войти" />
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            <EditableText textKey="cabinet.login.title" fallback="Личный кабинет" />
          </h1>
          <p className="text-gray-600 mb-4">{client.email}</p>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab('profile')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                tab === 'profile' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              <EditableText textKey="cabinet.nav.profile" fallback="Личные данные" />
            </button>
            <button
              type="button"
              onClick={() => setTab('bookings')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                tab === 'bookings' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              <EditableText textKey="cabinet.nav.bookings" fallback="Мои заявки" />
            </button>
            <button
              type="button"
              onClick={() => setTab('payments')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                tab === 'payments' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              <EditableText textKey="cabinet.nav.payments" fallback="Оплаты" />
            </button>
          </div>
        </div>

        {tab === 'profile' && <ProfilePanel client={client} />}

        {tab === 'bookings' && (
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              <EditableText textKey="cabinet.nav.bookings" fallback="Мои заявки" />
            </h2>

            {bookings.length === 0 ? (
              <p className="text-gray-500">
                <EditableText textKey="cabinet.bookings.empty_state" fallback="Пока нет заявок" />
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bookings.map((b) => (
                  <article key={b.id} className="rounded-xl border border-gray-200 p-4">
                    <h3 className="font-semibold text-gray-900">{b.name}</h3>
                    <p className="text-sm text-gray-600">{b.email}</p>
                    <p className="text-sm text-gray-600 mb-2">{b.phone}</p>
                    <p className="text-sm text-gray-700">
                      {b.date} {b.time}
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <div className="text-xs text-gray-600">
                        Статус: <span className="font-medium text-gray-900">{b.status ? bookingStatusText[b.status] : '-'}</span>
                      </div>
                      <div className="text-xs text-gray-600">
                        {t('cabinet.nav.payments', 'Оплаты')}: <span className="font-medium text-gray-900">{b.paymentStatus ? paymentText[b.paymentStatus] : '-'}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'payments' && (
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              <EditableText textKey="cabinet.nav.payments" fallback="Оплаты" />
            </h2>

            {paymentBookings.length === 0 ? (
              <p className="text-gray-500">
                <EditableText textKey="cabinet.payments.empty_state" fallback="Пока нет оплат" />
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentBookings.map((b) => (
                  <article key={b.id} className="rounded-xl border border-gray-200 p-4">
                    <h3 className="font-semibold text-gray-900">{b.name}</h3>
                    <p className="text-sm text-gray-600">
                      {b.date} {b.time}
                    </p>
                    <p className="text-sm text-gray-600">
                      Карта: <span className="font-medium text-gray-900">{b.cardLast4 ? `•••• ${b.cardLast4}` : '-'}</span>
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

