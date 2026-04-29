import { useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, FileText, Lock, CheckCircle } from 'lucide-react';
import { BookingFormData } from '../types';
import { useSiteTexts } from '../lib/siteTexts';
import EditableText from '../components/EditableText';
import { createNeonBooking } from '../lib/neonBookings';
import { ensureClientAccount } from '../lib/neonClients';
import { updateNeonBookingCardLast4 } from '../lib/neonBookings';

interface BookingProps {
  preselectedSpecialistId?: string;
}

const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN as string | undefined;
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID as string | undefined;
const CONTACT_PHONE = '+7 978 726 1058';
const TELEGRAM_LINK = 'https://t.me/antinarkologiya';
const MAX_LINK = 'https://max.ru';
const SECOND_CONTACT_PHONE = '+7 978 726 10 58';

export default function Booking({ preselectedSpecialistId: _preselectedSpecialistId }: BookingProps) {
  const { t } = useSiteTexts();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<BookingFormData>({
    specialistId: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    description: '',
    consent: false,
    accountPassword: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const [accountPasswordConfirm, setAccountPasswordConfirm] = useState('');
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    holderName: ''
  });
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [createdBookingId, setCreatedBookingId] = useState<string | null>(null);

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour < 18; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
      slots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
    return slots;
  };

  const generateAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        dates.push(date.toISOString().split('T')[0]);
      }
    }
    return dates;
  };

  const timeSlots = generateTimeSlots();
  const availableDates = generateAvailableDates();

  const sendToTelegram = async () => {
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      return;
    }

    const text = [
      t('booking.telegram.new_request_title', 'Новая заявка с сайта АНТИНАРКОЛОГИЯ'),
      '',
      `${t('booking.telegram.name', 'Имя:')} ${formData.name}`,
      `${t('booking.telegram.email', 'Email:')} ${formData.email}`,
      `${t('booking.telegram.phone', 'Телефон:')} ${formData.phone || t('booking.telegram.phone_empty', 'не указан')}`,
      `${t('booking.telegram.date', 'Дата:')} ${new Date(formData.date).toLocaleDateString('ru-RU')}`,
      `${t('booking.telegram.time', 'Время:')} ${formData.time}`,
      `${t('booking.telegram.request', 'Запрос:')} ${formData.description || t('booking.telegram.request_empty', 'не указан')}`
    ].join('\n');

    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text
      })
    });

    if (!response.ok) {
      throw new Error(t('booking.error.telegram_send_failed', 'Не удалось отправить заявку в Telegram'));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.consent && formData.date && formData.time) {
      const password = formData.accountPassword ?? '';
      if (password.length < 6) {
        setSendError(t('booking.error.account_password_invalid', 'Пароль слишком короткий. Минимум 6 символов.'));
        return;
      }
      if (password !== accountPasswordConfirm) {
        setSendError(t('booking.error.account_password_mismatch', 'Пароли не совпадают.'));
        return;
      }

      const normalizedEmail = formData.email.trim().toLowerCase();
      const bookingFormData: BookingFormData = { ...formData, email: normalizedEmail };

      setSending(true);
      setSendError(null);
      let createdId: string | null = null;
      try {
        await ensureClientAccount({
          email: bookingFormData.email,
          password,
          fullName: bookingFormData.name,
          phone: bookingFormData.phone
        });

        const created = await createNeonBooking(bookingFormData);
        createdId = created.id;
        setCreatedBookingId(createdId);
        await sendToTelegram();
      } catch (error) {
        if (error instanceof Error && error.message === 'INVALID_PASSWORD') {
          setSendError(t('booking.error.account_exists_wrong_password', 'Такой email уже зарегистрирован, но пароль неверный.'));
        } else {
          setSendError(error instanceof Error ? error.message : t('booking.error.send_default', 'Ошибка отправки'));
        }
      } finally {
        setSending(false);
      }
      setSubmitted(createdId !== null);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_PHONE);
      setCopyStatus('done');
    } catch {
      setCopyStatus('error');
    }
  };

  const handleFakePayment = async (event: React.FormEvent) => {
    event.preventDefault();
    setPaymentError(null);

    if (
      paymentData.cardNumber.replace(/\s/g, '').length < 16 ||
      paymentData.expiry.length < 5 ||
      paymentData.cvv.length < 3 ||
      paymentData.holderName.trim().length < 2
    ) {
      setPaymentError(t('booking.error.payment_invalid', 'Пожалуйста, заполните данные карты корректно.'));
      return;
    }

    setPaymentProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setPaymentProcessing(false);

    if (createdBookingId) {
      const digits = paymentData.cardNumber.replace(/\s/g, '');
      const last4 = digits.slice(-4);
      await updateNeonBookingCardLast4(createdBookingId, last4);
    }
    setPaymentComplete(true);
  };

  const handlePaymentModalOpen = () => {
    setPaymentModalOpen(true);
    setCopyStatus('idle');
    setPaymentError(null);
    setPaymentProcessing(false);
    setPaymentComplete(false);
    setPaymentData({
      cardNumber: '',
      expiry: '',
      cvv: '',
      holderName: ''
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-900 mb-6">{t('booking.success.title', 'Запись подтверждена!')}</h1>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <p className="text-lg text-gray-700 mb-4">
              {t('booking.success.text', 'Ваша заявка успешно отправлена. Мы свяжемся с вами в ближайшее время для подтверждения.')}
            </p>
            <div className="bg-blue-50 rounded-lg p-6 mt-6 text-left">
              <h3 className="font-semibold text-gray-900 mb-4">{t('booking.success.details_title', 'Детали записи:')}</h3>
              <div className="space-y-2 text-gray-700">
                <p><strong>{t('booking.success.detail_date', 'Дата:')}</strong> {new Date(formData.date).toLocaleDateString('ru-RU')}</p>
                <p><strong>{t('booking.success.detail_time', 'Время:')}</strong> {formData.time}</p>
                <p><strong>{t('booking.success.detail_name', 'Имя:')}</strong> {formData.name}</p>
                <p><strong>{t('booking.success.detail_email', 'Email:')}</strong> {formData.email}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-6">
              {t('booking.success.notice', 'Это информационно-консультационный формат, не медицинская услуга. Если потребуется медицинская помощь, мы подскажем, куда обратиться к лицензированным специалистам по месту их работы.')}
            </p>
            <button
              type="button"
              onClick={handlePaymentModalOpen}
              className="mt-6 w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              {t('booking.success.pay_button', 'Оплатить')}
            </button>
          </div>
        </div>

        {paymentModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setPaymentModalOpen(false)}
            />
            <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-left">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('booking.payment.title', 'Оплата')}</h2>
              {!paymentComplete && (
                <>
                  <p className="text-gray-700 mb-6">
                    {t('booking.payment.description', 'Введите данные карты для подтверждения оплаты.\nЭто демонстрационный режим без списания средств.')}
                  </p>

                  <form onSubmit={handleFakePayment} className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-500 mb-2"><EditableText textKey="booking.payment.card_number" fallback="Номер карты" /></label>
                      <input
                        type="text"
                        value={paymentData.cardNumber}
                        onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                        placeholder="0000 0000 0000 0000"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm text-gray-500 mb-2"><EditableText textKey="booking.payment.expiry" fallback="Срок действия" /></label>
                        <input
                          type="text"
                          value={paymentData.expiry}
                          onChange={(e) => setPaymentData({ ...paymentData, expiry: e.target.value })}
                          placeholder="MM/YY"
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-500 mb-2"><EditableText textKey="booking.payment.cvv" fallback="CVV" /></label>
                        <input
                          type="password"
                          value={paymentData.cvv}
                          onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                          placeholder="***"
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-2"><EditableText textKey="booking.payment.holder" fallback="Имя держателя карты" /></label>
                      <input
                        type="text"
                        value={paymentData.holderName}
                        onChange={(e) => setPaymentData({ ...paymentData, holderName: e.target.value })}
                        placeholder="IVAN IVANOV"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        required
                      />
                    </div>

                    {paymentError && (
                      <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3">
                        {paymentError}
                      </p>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        disabled={paymentProcessing}
                        className="px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:bg-blue-300"
                      >
                        {paymentProcessing
                          ? <EditableText textKey="booking.payment.confirming" fallback="Подтверждаем оплату..." />
                          : <EditableText textKey="booking.payment.confirm" fallback="Подтвердить оплату" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentModalOpen(false)}
                        className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <EditableText textKey="booking.payment.close" fallback="Закрыть" />
                      </button>
                    </div>
                  </form>
                </>
              )}

              {paymentComplete && (
                <>
                  <p className="text-green-700 bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                    <EditableText textKey="booking.payment.success" fallback="Оплата успешно подтверждена." />
                  </p>
                  <p className="text-gray-700 mb-6">
                    <EditableText textKey="booking.payment.after_text" fallback="Для завершения записи свяжитесь с нами любым удобным способом:" />
                  </p>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-2"><EditableText textKey="booking.payment.phones" fallback="Телефоны" /></p>
                      <div className="flex flex-col gap-1">
                        <a href="tel:+79787261058" className="text-blue-700 font-semibold hover:text-blue-800">
                          {CONTACT_PHONE}
                        </a>
                        <a href="tel:+79787261058" className="text-blue-700 font-semibold hover:text-blue-800">
                          {SECOND_CONTACT_PHONE}
                        </a>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-2"><EditableText textKey="booking.payment.telegram" fallback="Telegram" /></p>
                      <a
                        href={TELEGRAM_LINK}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 font-semibold hover:text-blue-800"
                      >
                        <EditableText textKey="booking.payment.telegram_link" fallback="Написать в Telegram" />
                      </a>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-2"><EditableText textKey="booking.payment.max" fallback="MAX" /></p>
                      <a
                        href={MAX_LINK}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 font-semibold hover:text-blue-800"
                      >
                        <EditableText textKey="booking.payment.max_link" fallback="Связаться через MAX" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <EditableText textKey="booking.payment.copy_phone" fallback="Скопировать номер" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentModalOpen(false)}
                      className="px-5 py-2.5 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-colors"
                    >
                      <EditableText textKey="booking.payment.close" fallback="Закрыть" />
                    </button>
                  </div>

                  {copyStatus === 'done' && (
                    <p className="mt-3 text-sm text-green-700"><EditableText textKey="booking.payment.copied" fallback="Номер скопирован" /></p>
                  )}
                  {copyStatus === 'error' && (
                    <p className="mt-3 text-sm text-amber-700">
                      <EditableText textKey="booking.payment.copy_error" fallback="Не удалось скопировать автоматически, пожалуйста скопируйте вручную." />
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('booking.page_title', 'Запись на консультацию')}</h1>
          <p className="text-lg text-gray-600">
            {t('booking.page_subtitle', 'Выберите удобные дату и время, оставьте контакт — мы свяжемся с вами.')}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            {t('booking.page_notice', 'Формат онлайн. Конфиденциально. Не диагностика и не лечение. Мы не назначаем терапию и не выписываем рецепты.')}
          </p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2].map(num => (
              <div key={num} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= num
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {num}
                </div>
                {num < 2 && (
                  <div
                    className={`w-16 h-1 ${
                      step > num ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-2 text-blue-600" />
                <EditableText textKey="booking.step1.title" fallback="Шаг 1: Выберите дату и время" />
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <EditableText textKey="booking.step1.date_label" fallback="Выберите дату" />
                  </label>
                  <select
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    required
                  >
                    <option value="">{t('booking.step1.date_placeholder', 'Выберите дату')}</option>
                    {availableDates.map(date => (
                      <option key={date} value={date}>
                        {new Date(date).toLocaleDateString('ru-RU', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <EditableText textKey="booking.step1.time_label" fallback="Выберите время" />
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map(time => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setFormData({ ...formData, time })}
                        className={`p-2 rounded-lg border text-sm font-medium transition-all ${
                          formData.time === time
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-600'
                        }`}
                      >
                        <Clock className="w-4 h-4 inline mr-1" />
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex space-x-4 mt-8">
                <button
                  onClick={() => setStep(2)}
                  disabled={!formData.date || !formData.time}
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <EditableText textKey="booking.step1.next_button" fallback="Далее" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <FileText className="w-6 h-6 mr-2 text-blue-600" />
                <EditableText textKey="booking.step2.title" fallback="Шаг 2: Контакт для ответа" />
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <EditableText textKey="booking.form.name" fallback="Имя *" />
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      placeholder={t('booking.form.name_placeholder', 'Ваше имя')}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <EditableText textKey="booking.form.email" fallback="Email *" />
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <EditableText textKey="booking.form.phone" fallback="Телефон (опционально)" />
                  </label>
                  <div className="relative">
                    <Phone className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      placeholder="+7 (XXX) XXX-XX-XX"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <EditableText textKey="booking.form.description" fallback="Кратко опишите запрос" />
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder={t('booking.form.description_placeholder', 'Опишите ситуацию и вопрос, с которым нужна консультация...')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <EditableText textKey="booking.form.account_password" fallback="Пароль для кабинета *" />
                  </label>
                  <input
                    type="password"
                    value={formData.accountPassword ?? ''}
                    onChange={(e) => setFormData({ ...formData, accountPassword: e.target.value })}
                    placeholder={t('booking.form.account_password_placeholder', 'Введите пароль')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <EditableText textKey="booking.form.account_password_confirm" fallback="Повторите пароль *" />
                  </label>
                  <input
                    type="password"
                    value={accountPasswordConfirm}
                    onChange={(e) => setAccountPasswordConfirm(e.target.value)}
                    placeholder={t('booking.form.account_password_confirm_placeholder', 'Повторите пароль')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    required
                  />
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <label className="flex items-start cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 mr-3 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-600"
                      required
                    />
                    <span className="text-sm text-gray-700">
                      <Lock className="w-4 h-4 inline mr-1 text-blue-600" />
                      <EditableText textKey="booking.form.consent" fallback="Я согласен с условиями конфиденциальности. Понимаю, что консультация носит информационный характер и не является медицинской услугой." />
                    </span>
                  </label>
                </div>
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <EditableText textKey="booking.form.back_button" fallback="Назад" />
                  </button>
                  <button
                    type="submit"
                    disabled={!formData.consent || sending}
                    className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    {sending
                      ? <EditableText textKey="booking.form.submitting" fallback="Отправка..." />
                      : <EditableText textKey="booking.form.submit_button" fallback="Отправить заявку" />}
                  </button>
                </div>
                {sendError && (
                  <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3">
                    {sendError}. {t('booking.error.telegram_saved_local', 'Заявка сохранена локально, но в Telegram не отправлена.')}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
