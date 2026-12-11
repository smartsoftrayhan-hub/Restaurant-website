import {useEffect, useState} from 'react';
import {ArrowLeft, CheckCircle2, MapPin, Phone, Trash2} from 'lucide-react';

export interface ReservationRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  notes: string;
  createdAt: string;
}

interface ContactPageProps {
  defaultDate: string;
  prefillNote: string;
  onBackHome: () => void;
}

const STORAGE_KEY = 'purnima_restaurant_reservations_v1';

const TIME_SLOTS = [
  '8:30 AM (Breakfast)',
  '12:30 PM (Lunch)',
  '1:30 PM (Lunch)',
  '3:00 PM',
  '6:30 PM (Evening Grill)',
  '7:30 PM (Dinner)',
  '8:30 PM (Dinner)',
  '9:30 PM (Dinner)',
];

const BRANCH_SEATING_OPTIONS = [
  'Gulshan Branch — Main Dining (01912-102538)',
  'Gulshan Branch — Family Lounge',
  'Shajadpur Branch — Main Dining (01849-785074)',
  'Private Group / Banquet Seating',
];

export function ContactPage({
  defaultDate,
  prefillNote,
  onBackHome,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(defaultDate);
  const [time, setTime] = useState('7:30 PM (Dinner)');
  const [guests, setGuests] = useState('2 Guests');
  const [seating, setSeating] = useState(BRANCH_SEATING_OPTIONS[0]);
  const [notes, setNotes] = useState(prefillNote);
  const [formError, setFormError] = useState('');
  const [latestConfirmation, setLatestConfirmation] = useState<ReservationRecord | null>(null);
  const [showMap, setShowMap] = useState(true);
  const [savedBookings, setSavedBookings] = useState<ReservationRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ReservationRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (prefillNote) {
      setNotes(prefillNote);
    }
  }, [prefillNote]);

  const persistBookings = (next: ReservationRecord[]) => {
    setSavedBookings(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name for the reservation.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setFormError('Please enter a valid Bangladesh mobile or telephone number.');
      return;
    }
    if (!date) {
      setFormError('Please select a reservation date.');
      return;
    }

    const newBooking: ReservationRecord = {
      id: `PR-${Math.floor(100000 + Math.random() * 900000)}`,
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      date,
      time,
      guests,
      seating,
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newBooking, ...savedBookings].slice(0, 5);
    persistBookings(updated);
    setLatestConfirmation(newBooking);
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
  };

  const handleCancelBooking = (id: string) => {
    const updated = savedBookings.filter((b) => b.id !== id);
    persistBookings(updated);
    if (latestConfirmation?.id === id) {
      setLatestConfirmation(null);
    }
  };

  return (
    <section className="bg-[#FAF9F7] py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-[#5C554E] transition-colors hover:text-[#B5191A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home &amp; Menu</span>
        </button>

        <div className="mt-6 border-b border-[#171513]/10 pb-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#B5191A]">
            Contact &amp; Table Reservations
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#171513] sm:text-5xl [text-wrap:balance]">
            Book a table at Gulshan or Shajadpur
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4F4942]">
            Reserve morning breakfast, corporate lunches, evening kebab platters, or family Kacchi
            Biryani feasts directly at either of our Dhaka branches.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Branch Contact Cards + Saved Bookings */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-[#171513]/10 bg-[#F4F1EC] p-6">
              <h2 className="font-display text-xl font-semibold text-[#171513]">
                Gulshan Branch
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4F4942]">
                50 Habib Super Market, Gulshan Avenue (Opposite Navana Tower), Gulshan-1, Dhaka
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold tabular-nums text-[#B5191A]">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>01912-102538 · +880 2-9886667</span>
              </p>
            </div>

            <div className="rounded-lg border border-[#171513]/10 bg-[#F4F1EC] p-6">
              <h2 className="font-display text-xl font-semibold text-[#171513]">
                Shajadpur Branch
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4F4942]">
                Shajadpur Main Road, Gulshan-Badda Link, Dhaka
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold tabular-nums text-[#B5191A]">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>01849-785074</span>
              </p>
            </div>

            <div className="rounded-lg border border-[#171513]/10 bg-[#F4F1EC] p-6 text-sm text-[#4F4942]">
              <p className="font-semibold text-[#171513]">Daily Service Hours</p>
              <p className="mt-1.5 tabular-nums">
                Morning Paratha &amp; Paya: 7:30 AM – 11:30 AM
              </p>
              <p className="tabular-nums">Bangla Lunch &amp; Kacchi: 12:00 PM – 4:00 PM</p>
              <p className="tabular-nums">Evening Kebab &amp; Dinner: 4:00 PM – 11:30 PM</p>
            </div>

            {savedBookings.length > 0 && (
              <div className="rounded-lg border border-[#171513]/10 bg-[#F4F1EC] p-5">
                <p className="text-xs font-semibold tracking-wide text-[#171513]">
                  Your Saved Reservations
                </p>
                <div className="mt-3 divide-y divide-[#171513]/10">
                  {savedBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-start justify-between gap-3 py-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#171513]">
                          {booking.date} · {booking.time} · {booking.guests}
                        </p>
                        <p className="mt-0.5 text-[#5C554E]">
                          {booking.seating} · Ref{' '}
                          <span className="tabular-nums">{booking.id}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Cancel reservation ${booking.id}`}
                        onClick={() => handleCancelBooking(booking.id)}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#6B645C] hover:bg-[#171513]/10 hover:text-[#171513]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Reservation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#171513]/10 bg-[#F4F1EC] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#171513]">
                Reservation Request
              </h2>
              <p className="mt-1 text-xs text-[#5C554E]">
                Instant table confirmation reference saved locally for your visit.
              </p>

              {latestConfirmation && (
                <div
                  role="status"
                  className="mt-5 rounded-md border border-[#1E5631]/25 bg-[#1E5631]/8 p-4 text-sm text-[#171513]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1E5631]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#1E5631]">
                        Reservation Confirmed · Reference {latestConfirmation.id}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#3F3A35]">
                        Table for {latestConfirmation.guests} on {latestConfirmation.date} at{' '}
                        {latestConfirmation.time} ({latestConfirmation.seating}). Confirmation
                        recorded for {latestConfirmation.name}.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {formError && (
                <div
                  role="alert"
                  className="mt-5 rounded-md border border-[#9B2C2C]/30 bg-[#9B2C2C]/10 px-4 py-3 text-xs font-medium text-[#7B1E1E]"
                >
                  {formError}
                </div>
              )}

              <form onSubmit={handleReservationSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-name" className="block text-xs font-semibold text-[#171513]">
                      Full Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      placeholder="Tariqul Islam"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#171513]/15 bg-[#FAF9F7] px-3.5 text-sm text-[#171513] placeholder:text-[#8E867D] focus:border-[#B5191A] focus:outline-none focus:ring-1 focus:ring-[#B5191A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="res-email" className="block text-xs font-semibold text-[#171513]">
                      Email Address
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      required
                      placeholder="guest@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#171513]/15 bg-[#FAF9F7] px-3.5 text-sm text-[#171513] placeholder:text-[#8E867D] focus:border-[#B5191A] focus:outline-none focus:ring-1 focus:ring-[#B5191A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-phone" className="block text-xs font-semibold text-[#171513]">
                      Mobile Number
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      placeholder="01711-000000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#171513]/15 bg-[#FAF9F7] px-3.5 text-sm tabular-nums text-[#171513] placeholder:text-[#8E867D] focus:border-[#B5191A] focus:outline-none focus:ring-1 focus:ring-[#B5191A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="res-seating" className="block text-xs font-semibold text-[#171513]">
                      Branch &amp; Seating
                    </label>
                    <select
                      id="res-seating"
                      value={seating}
                      onChange={(e) => setSeating(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#171513]/15 bg-[#FAF9F7] px-3.5 text-sm text-[#171513] focus:border-[#B5191A] focus:outline-none focus:ring-1 focus:ring-[#B5191A]"
                    >
                      {BRANCH_SEATING_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="res-date" className="block text-xs font-semibold text-[#171513]">
                      Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#171513]/15 bg-[#FAF9F7] px-3.5 text-sm tabular-nums text-[#171513] focus:border-[#B5191A] focus:outline-none focus:ring-1 focus:ring-[#B5191A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="res-time" className="block text-xs font-semibold text-[#171513]">
                      Time
                    </label>
                    <select
                      id="res-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#171513]/15 bg-[#FAF9F7] px-3.5 text-sm tabular-nums text-[#171513] focus:border-[#B5191A] focus:outline-none focus:ring-1 focus:ring-[#B5191A]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-guests" className="block text-xs font-semibold text-[#171513]">
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#171513]/15 bg-[#FAF9F7] px-3.5 text-sm tabular-nums text-[#171513] focus:border-[#B5191A] focus:outline-none focus:ring-1 focus:ring-[#B5191A]"
                    >
                      {['1 Guest', '2 Guests', '3 Guests', '4 Guests', '6 Guests', '8+ Guests'].map(
                        (count) => (
                          <option key={count} value={count}>
                            {count}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="res-notes" className="block text-xs font-semibold text-[#171513]">
                    Dish Requests or Event Notes (Optional)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    placeholder="Kacchi Biryani, Beef Seekh Kabab, Boal Fish Bhuna, or family celebration notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#171513]/15 bg-[#FAF9F7] p-3.5 text-sm text-[#171513] placeholder:text-[#8E867D] focus:border-[#B5191A] focus:outline-none focus:ring-1 focus:ring-[#B5191A]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#B5191A] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#8E1213] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5191A]"
                >
                  Confirm Table Reservation
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Interactive Gulshan-1 Location Map on Contact Page */}
        <div className="mt-14 overflow-hidden rounded-lg border border-[#171513]/10 bg-[#181614] p-5 text-[#FAF9F7]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex items-center gap-2 text-xs">
              <MapPin className="h-4 w-4 text-[#E6B873]" aria-hidden="true" />
              <span className="font-semibold text-white">
                50 Habib Super Market, Gulshan Avenue · Opposite Navana Tower, Gulshan-1, Dhaka
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowMap((prev) => !prev)}
              className="text-xs font-medium text-[#E6B873] underline underline-offset-4 hover:text-white"
            >
              {showMap ? 'Hide Map' : 'Show Map'}
            </button>
          </div>

          {showMap && (
            <svg
              viewBox="0 0 800 220"
              className="h-48 w-full rounded bg-[#121110]"
              role="img"
              aria-label="Gulshan-1 Dhaka street map showing Purnima Restaurant opposite Navana Tower"
            >
              <line x1="0" y1="65" x2="800" y2="65" stroke="#332E29" strokeWidth="10" />
              <line x1="0" y1="160" x2="800" y2="160" stroke="#332E29" strokeWidth="12" />
              <line x1="420" y1="0" x2="420" y2="220" stroke="#473F37" strokeWidth="16" />
              <circle cx="420" cy="160" r="24" fill="#181614" stroke="#473F37" strokeWidth="10" />

              <text x="190" y="50" fill="#8C8379" fontSize="11">
                Gulshan South Avenue
              </text>
              <text x="455" y="182" fill="#8C8379" fontSize="11">
                Gulshan-1 Circle
              </text>
              <text x="438" y="30" fill="#BFB7AC" fontSize="11">
                Gulshan Avenue
              </text>

              <rect x="335" y="88" width="60" height="32" rx="4" fill="#2A2521" />
              <text x="342" y="108" fill="#BFB7AC" fontSize="10">
                Navana Tower
              </text>

              <circle cx="445" cy="104" r="14" fill="#B5191A" fillOpacity="0.3" />
              <circle cx="445" cy="104" r="6" fill="#B5191A" />
              <text x="462" y="108" fill="#FAF9F7" fontSize="13" fontWeight="600">
                Purnima Restaurant (50 Habib Market)
              </text>
            </svg>
          )}
        </div>
      </div>
    </section>
  );
}
