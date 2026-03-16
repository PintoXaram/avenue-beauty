"use client";

import { useState, useEffect, useRef } from "react";

const serviceOptions = [
  { name: "Уход за лицом", duration: "60–90 мин" },
  { name: "Наращивание ресниц", duration: "90–120 мин" },
  { name: "Маникюр", duration: "60 мин" },
  { name: "Педикюр", duration: "60 мин" },
  { name: "Брови", duration: "45–60 мин" },
  { name: "Макияж", duration: "60–90 мин" },
  { name: "Загар", duration: "30–45 мин" },
];

const specialists = [
  { name: "Анна К.", role: "Лицо и макияж", services: ["Уход за лицом", "Макияж"] },
  { name: "Мария Д.", role: "Мастер ногтевого сервиса", services: ["Маникюр", "Педикюр"] },
  { name: "Елена С.", role: "Ресницы и брови", services: ["Наращивание ресниц", "Брови"] },
  { name: "Ольга В.", role: "Загар и уход за телом", services: ["Загар"] },
  { name: "Дарья М.", role: "Универсальный мастер", services: ["Уход за лицом", "Макияж", "Маникюр", "Педикюр"] },
  { name: "Ксения Л.", role: "Мастер ногтевого сервиса", services: ["Маникюр", "Педикюр"] },
];

const timeSlots = [
  "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30", "18:00", "18:30",
  "19:00",
];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const monthNames = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

export default function Booking() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [selectedSpecialist, setSelectedSpecialist] = useState("");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const now = new Date();
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [viewYear, setViewYear] = useState(now.getFullYear());

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up");
            entry.target.classList.remove("opacity-0");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll("[data-reveal]");
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const availableSpecialists = specialists.filter((s) =>
    s.services.includes(selectedService)
  );

  const handleSubmit = () => {
    if (name && phone && selectedService && selectedDate && selectedTime) {
      setSubmitted(true);
    }
  };

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  if (submitted) {
    return (
      <section id="booking" className="relative py-24 lg:py-32">
        <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-avenue-gold/30 to-transparent" />
        <div className="mx-auto max-w-2xl px-6 text-center">
          <div className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-full border border-avenue-gold/30 bg-avenue-gold/10">
            <svg className="h-8 w-8 text-avenue-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="mb-4 font-display text-4xl font-light text-avenue-cream md:text-5xl">
            Вы <span className="italic text-avenue-gold">записаны</span>
          </h2>
          <p className="mb-2 font-body text-lg text-avenue-muted">
            {selectedService}{selectedSpecialist ? ` — ${selectedSpecialist}` : ""} {selectedDate} в {selectedTime}
          </p>
          <p className="font-body text-sm text-avenue-faded">
            Мы отправим подтверждение на ваш телефон. Ждём вас в Avenue.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" ref={sectionRef} className="relative py-24 lg:py-32">
      <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-avenue-gold/30 to-transparent" />

      <div className="mx-auto max-w-4xl px-6 lg:px-16">
        {/* Header */}
        <div className="mb-16 text-center" data-reveal>
          <span className="mb-4 inline-block font-body text-xs font-light tracking-[0.2em] uppercase text-avenue-gold">
            Запись
          </span>
          <h2 className="mb-6 font-display text-4xl font-light tracking-tight text-avenue-cream md:text-5xl lg:text-6xl">
            Забронируйте свой
            <br />
            <span className="italic text-avenue-gold">Опыт</span>
          </h2>
          <p className="mx-auto max-w-lg font-body text-base font-light text-avenue-muted">
            Выберите услугу, мастера, дату и время — обо всём остальном позаботимся мы.
          </p>
        </div>

        {/* Progress steps */}
        <div className="mb-8 flex items-center justify-center gap-2 sm:mb-12 sm:gap-4" data-reveal>
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => {
                  if (s === 1) setStep(1);
                  if (s === 2 && selectedService) setStep(2);
                  if (s === 3 && selectedSpecialist) setStep(3);
                  if (s === 4 && selectedDate && selectedTime) setStep(4);
                }}
                className={`flex h-8 w-8 items-center justify-center font-body text-xs transition-all duration-300 sm:h-10 sm:w-10 sm:text-sm ${
                  step >= s
                    ? "border border-avenue-gold bg-avenue-gold/10 text-avenue-gold"
                    : "border border-avenue-border text-avenue-faded"
                }`}
              >
                {s}
              </button>
              {s < 4 && (
                <div
                  className={`h-px w-5 transition-all duration-300 sm:w-8 ${
                    step > s ? "bg-avenue-gold" : "bg-avenue-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="grid gap-3 sm:grid-cols-2" data-reveal>
            {serviceOptions.map((service) => (
              <button
                key={service.name}
                onClick={() => {
                  setSelectedService(service.name);
                  setSelectedSpecialist("");
                  setStep(2);
                }}
                className={`group flex items-center justify-between border p-5 text-left transition-all duration-300 ${
                  selectedService === service.name
                    ? "border-avenue-gold bg-avenue-gold/5"
                    : "border-avenue-border bg-avenue-dark hover:border-avenue-gold/40"
                }`}
              >
                <div>
                  <span className="block font-display text-xl text-avenue-cream">{service.name}</span>
                  <span className="block font-body text-xs text-avenue-faded">{service.duration}</span>
                </div>
                <svg
                  className={`h-5 w-5 transition-all duration-300 ${
                    selectedService === service.name ? "text-avenue-gold" : "text-avenue-faded opacity-0 group-hover:opacity-100"
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Specialist Selection */}
        {step === 2 && (
          <div data-reveal>
            <h3 className="mb-6 text-center font-display text-2xl text-avenue-cream">
              Выберите мастера
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {availableSpecialists.map((spec) => (
                <button
                  key={spec.name}
                  onClick={() => {
                    setSelectedSpecialist(spec.name);
                    setStep(3);
                  }}
                  className={`group flex flex-col items-center border p-6 text-center transition-all duration-300 ${
                    selectedSpecialist === spec.name
                      ? "border-avenue-gold bg-avenue-gold/5"
                      : "border-avenue-border bg-avenue-dark hover:border-avenue-gold/40"
                  }`}
                >
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-avenue-gold/30 bg-avenue-gold/10">
                    <span className="font-display text-lg text-avenue-gold">
                      {spec.name.charAt(0)}
                    </span>
                  </div>
                  <span className="block font-display text-lg text-avenue-cream">{spec.name}</span>
                  <span className="block font-body text-xs text-avenue-faded">{spec.role}</span>
                </button>
              ))}
              <button
                onClick={() => {
                  setSelectedSpecialist("Любой мастер");
                  setStep(3);
                }}
                className={`group flex flex-col items-center border p-6 text-center transition-all duration-300 ${
                  selectedSpecialist === "Любой мастер"
                    ? "border-avenue-gold bg-avenue-gold/5"
                    : "border-avenue-border bg-avenue-dark hover:border-avenue-gold/40"
                }`}
              >
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-avenue-border bg-avenue-elevated">
                  <svg className="h-6 w-6 text-avenue-faded" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="block font-display text-lg text-avenue-cream">Любой мастер</span>
                <span className="block font-body text-xs text-avenue-faded">Мы подберём лучшего</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Date & Time */}
        {step === 3 && (
          <div className="grid gap-8 lg:grid-cols-2" data-reveal>
            {/* Calendar */}
            <div className="border border-avenue-border bg-avenue-dark p-6">
              <div className="mb-6 flex items-center justify-between">
                <button onClick={prevMonth} className="text-avenue-faded transition-colors hover:text-avenue-gold">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <span className="font-display text-xl text-avenue-cream">
                  {monthNames[viewMonth]} {viewYear}
                </span>
                <button onClick={nextMonth} className="text-avenue-faded transition-colors hover:text-avenue-gold">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Day headers */}
              <div className="mb-2 grid grid-cols-7 gap-1">
                {["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"].map((d) => (
                  <div key={d} className="py-2 text-center font-body text-[10px] tracking-[0.1em] uppercase text-avenue-faded">
                    {d}
                  </div>
                ))}
              </div>

              {/* Calendar days */}
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const date = new Date(viewYear, viewMonth, day);
                  const dateStr = `${day} ${monthNames[viewMonth].toLowerCase()} ${viewYear}`;
                  const isPast = date < today;
                  const isSelected = selectedDate === dateStr;
                  const isToday = date.getTime() === today.getTime();

                  return (
                    <button
                      key={day}
                      disabled={isPast}
                      onClick={() => setSelectedDate(dateStr)}
                      className={`py-2.5 text-center font-body text-sm transition-all duration-200 ${
                        isPast
                          ? "cursor-not-allowed text-avenue-subtle"
                          : isSelected
                          ? "bg-avenue-gold text-avenue-black"
                          : isToday
                          ? "border border-avenue-gold/40 text-avenue-gold hover:bg-avenue-gold/10"
                          : "text-avenue-cream hover:bg-avenue-elevated"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time slots */}
            <div>
              <h3 className="mb-4 font-display text-xl text-avenue-cream">
                {selectedDate ? `Время на ${selectedDate}` : "Сначала выберите дату"}
              </h3>
              {selectedDate && (
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => {
                        setSelectedTime(time);
                        setStep(4);
                      }}
                      className={`py-3 text-center font-body text-sm transition-all duration-200 ${
                        selectedTime === time
                          ? "border border-avenue-gold bg-avenue-gold/10 text-avenue-gold"
                          : "border border-avenue-border text-avenue-muted hover:border-avenue-gold/40 hover:text-avenue-cream"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 4: Contact Details */}
        {step === 4 && (
          <div className="mx-auto max-w-md" data-reveal>
            <div className="mb-8 border border-avenue-border bg-avenue-dark p-6">
              <h3 className="mb-1 font-display text-xl text-avenue-cream">Ваша запись</h3>
              <p className="font-body text-sm text-avenue-muted">
                {selectedService} &middot; {selectedSpecialist} &middot; {selectedDate} &middot; {selectedTime}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block font-body text-xs tracking-[0.05em] uppercase text-avenue-faded">
                  Ваше имя
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Анна Петрова"
                  className="w-full border border-avenue-border bg-avenue-dark px-4 py-3 font-body text-sm text-avenue-cream placeholder:text-avenue-subtle outline-none transition-all duration-300 focus:border-avenue-gold"
                />
              </div>
              <div>
                <label className="mb-2 block font-body text-xs tracking-[0.05em] uppercase text-avenue-faded">
                  Номер телефона
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (___) ___-__-__"
                  className="w-full border border-avenue-border bg-avenue-dark px-4 py-3 font-body text-sm text-avenue-cream placeholder:text-avenue-subtle outline-none transition-all duration-300 focus:border-avenue-gold"
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={!name || !phone}
                className="mt-4 w-full bg-avenue-gold px-8 py-4 font-body text-sm font-medium tracking-[0.05em] uppercase text-avenue-black transition-all duration-300 hover:bg-avenue-gold-light disabled:cursor-not-allowed disabled:opacity-40"
              >
                Подтвердить запись
              </button>
              <p className="text-center font-body text-xs text-avenue-faded">
                Бесплатная отмена за 24 часа до записи
              </p>
            </div>
          </div>
        )}

        {/* Back button */}
        {step > 1 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setStep(step - 1)}
              className="font-body text-xs tracking-[0.05em] uppercase text-avenue-faded transition-colors hover:text-avenue-gold"
            >
              &larr; Назад
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
