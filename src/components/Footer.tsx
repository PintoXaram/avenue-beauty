export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-avenue-border bg-avenue-dark py-20 pb-24 md:pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <span className="mb-4 block font-accent text-2xl tracking-[0.15em] uppercase text-avenue-cream">
              Avenue
            </span>
            <p className="font-body text-sm font-light leading-relaxed text-avenue-muted">
              Люксовая студия красоты в сердце Воронежа. Где красота встречает архитектуру.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-6 font-body text-xs font-medium tracking-[0.1em] uppercase text-avenue-gold">
              Услуги
            </h4>
            <ul className="space-y-3">
              {["Уход за лицом", "Наращивание ресниц", "Маникюр и педикюр", "Брови", "Макияж", "Загар"].map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="font-body text-sm font-light text-avenue-muted transition-colors hover:text-avenue-cream"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-6 font-body text-xs font-medium tracking-[0.1em] uppercase text-avenue-gold">
              Контакты
            </h4>
            <ul className="space-y-3">
              <li className="font-body text-sm font-light text-avenue-muted">
                <span className="block text-avenue-cream">Адрес</span>
                Воронеж, Россия
              </li>
              <li className="font-body text-sm font-light text-avenue-muted">
                <span className="block text-avenue-cream">Телефон</span>
                <a href="tel:+7XXXXXXXXXX" className="transition-colors hover:text-avenue-gold">
                  +7 (XXX) XXX-XX-XX
                </a>
              </li>
              <li className="font-body text-sm font-light text-avenue-muted">
                <span className="block text-avenue-cream">Instagram</span>
                <a
                  href="https://instagram.com/avenue"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-avenue-gold"
                >
                  @avenue
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="mb-6 font-body text-xs font-medium tracking-[0.1em] uppercase text-avenue-gold">
              Часы работы
            </h4>
            <ul className="space-y-3">
              <li className="font-body text-sm font-light text-avenue-muted">
                <span className="block text-avenue-cream">Понедельник – Пятница</span>
                10:00 – 20:00
              </li>
              <li className="font-body text-sm font-light text-avenue-muted">
                <span className="block text-avenue-cream">Суббота</span>
                10:00 – 19:00
              </li>
              <li className="font-body text-sm font-light text-avenue-muted">
                <span className="block text-avenue-cream">Воскресенье</span>
                По записи
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-avenue-border pt-8 sm:flex-row">
          <p className="font-body text-xs text-avenue-faded">
            &copy; {new Date().getFullYear()} Avenue Beauty Studio. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-body text-xs text-avenue-faded transition-colors hover:text-avenue-gold">
              Конфиденциальность
            </a>
            <a href="#" className="font-body text-xs text-avenue-faded transition-colors hover:text-avenue-gold">
              Условия
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
