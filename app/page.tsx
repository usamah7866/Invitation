"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

const EVENT_DATE = new Date("2026-09-04T18:30:00+05:00");

const copy = {
  en: {
    open: "Open the invitation",
    invitation: "Together with their families",
    nikkah: "invite you to celebrate their Nikkah",
    scroll: "Scroll to begin",
    blessing: "And He placed between you affection and mercy",
    blessingRef: "Surah Ar-Rum · 30:21",
    event: "The Nikkah",
    eventText: "A sacred promise, witnessed by family and wrapped in the warmth of Lahore.",
    date: "Friday · 4 September 2026",
    venue: "Noor Mahal Courtyard",
    address: "Gulberg III · Lahore, Pakistan",
    directions: "Open directions",
    calendar: "Add to calendar",
    attire: "A note on attire",
    bride: "For her",
    brideLook: "Light pink · soft florals · heirloom gold",
    groom: "For him",
    groomLook: "Off-white · ivory · classic neutrals",
    program: "The evening",
    rsvp: "Will you join us?",
    rsvpText: "Your presence would make our celebration complete.",
    share: "Share on WhatsApp",
  },
  ur: {
    open: "دعوت نامہ کھولیں",
    invitation: "اپنے اہلِ خانہ کے ہمراہ",
    nikkah: "آپ کو اپنی تقریبِ نکاح میں مدعو کرتے ہیں",
    scroll: "آغاز کے لیے نیچے جائیں",
    blessing: "اور اس نے تمہارے درمیان محبت اور رحمت رکھ دی",
    blessingRef: "سورۃ الروم · ۳۰:۲۱",
    event: "تقریبِ نکاح",
    eventText: "ایک مقدس عہد، اپنوں کی گواہی اور لاہور کی گرمجوشی کے ساتھ۔",
    date: "جمعہ · ۴ ستمبر ۲۰۲۶",
    venue: "نور محل صحن",
    address: "گلبرگ ۳ · لاہور، پاکستان",
    directions: "راستہ دیکھیں",
    calendar: "کیلنڈر میں شامل کریں",
    attire: "لباس کی مناسبت",
    bride: "دلہن کے لیے",
    brideLook: "ہلکا گلابی · نرم پھول · سنہری زیور",
    groom: "دلہا کے لیے",
    groomLook: "آف وائٹ · آئیوری · کلاسیکی رنگ",
    program: "شام کا پروگرام",
    rsvp: "کیا آپ تشریف لائیں گے؟",
    rsvpText: "آپ کی موجودگی ہماری خوشی مکمل کرے گی۔",
    share: "واٹس ایپ پر شیئر کریں",
  },
};

function useCountdown() {
  const calculate = () => Math.max(0, EVENT_DATE.getTime() - Date.now());
  const [distance, setDistance] = useState(calculate);
  useEffect(() => {
    const timer = window.setInterval(() => setDistance(calculate()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance / 3600000) % 24),
    minutes: Math.floor((distance / 60000) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [language, setLanguage] = useState<"en" | "ur">("en");
  const [musicOn, setMusicOn] = useState(false);
  const [rsvpSent, setRsvpSent] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const countdown = useCountdown();
  const t = copy[language];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.14 },
    );
    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [opened]);

  const calendarHref = useMemo(() => {
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: "Ammar & Khaula's Nikkah",
      dates: "20260904T133000Z/20260904T173000Z",
      details: "Join Ammar Khan and Khaula Habib as they celebrate their Nikkah.",
      location: "Noor Mahal Courtyard, Gulberg III, Lahore, Pakistan",
    });
    return `https://calendar.google.com/calendar/render?${params}`;
  }, []);

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    if (musicOn) audioRef.current.pause();
    else await audioRef.current.play();
    setMusicOn(!musicOn);
  };

  const openInvitation = async () => {
    setOpened(true);
    document.body.classList.add("invitation-open");
    try {
      await audioRef.current?.play();
      setMusicOn(true);
    } catch {
      setMusicOn(false);
    }
  };

  const submitRsvp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    localStorage.setItem("ammar-khaula-rsvp", JSON.stringify(Object.fromEntries(form)));
    setRsvpSent(true);
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent("You are invited to Ammar & Khaula's Nikkah · 4 September 2026 · Lahore");
    window.open(`https://wa.me/?text=${text}%20${encodeURIComponent(window.location.href)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className={language === "ur" ? "urdu" : ""} dir={language === "ur" ? "rtl" : "ltr"}>
      <audio ref={audioRef} src="/nikkah-ambient.m4a" loop preload="auto" />

      <div className={`invitation-gate ${opened ? "is-open" : ""}`} aria-hidden={opened}>
        <div className="gate-panel gate-left" />
        <div className="gate-panel gate-right" />
        <div className="gate-content">
          <span className="tiny-caps">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</span>
          <div className="gate-monogram">A <i>✦</i> K</div>
          <p>{t.invitation}</p>
          <button className="seal-button" onClick={openInvitation} aria-label={t.open}>
            <span>ا ک</span>
          </button>
          <button className="open-copy" onClick={openInvitation}>{t.open}</button>
        </div>
      </div>

      <nav className="floating-nav" aria-label="Invitation controls">
        <button onClick={() => setLanguage(language === "en" ? "ur" : "en")} aria-label="Change language">
          {language === "en" ? "اردو" : "EN"}
        </button>
        <button onClick={toggleMusic} aria-label={musicOn ? "Mute music" : "Play music"}>
          {musicOn ? "♫" : "♪̸"}
        </button>
      </nav>

      <section className="hero" aria-label="Ammar and Khaula's Nikkah invitation">
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">{t.invitation}</p>
          <h1><span>Ammar</span><em>&amp;</em><span>Khaula</span></h1>
          <p className="hero-sub">{t.nikkah}</p>
          <div className="hero-date">04 · 09 · 2026</div>
        </div>
        <div className="scroll-cue"><span />{t.scroll}</div>
      </section>

      <section className="verse section-pad">
        <div className="reveal verse-frame">
          <span className="ornament">❦</span>
          <p className="arabic">وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p>
          <blockquote>“{t.blessing}.”</blockquote>
          <cite>{t.blessingRef}</cite>
        </div>
      </section>

      <section className="countdown-section section-pad">
        <div className="reveal section-heading">
          <span className="eyebrow">Until we say Qubool Hai</span>
          <h2>Counting every heartbeat</h2>
        </div>
        <div className="reveal countdown" aria-label="Countdown to the Nikkah">
          {Object.entries(countdown).map(([label, value]) => (
            <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section className="event-section section-pad">
        <div className="reveal event-card">
          <span className="arch-icon">⌒</span>
          <p className="eyebrow">The sacred celebration</p>
          <h2>{t.event}</h2>
          <p className="event-intro">{t.eventText}</p>
          <div className="date-display"><strong>04</strong><span>SEPTEMBER<br />2026</span></div>
          <div className="event-details">
            <p>{t.date}</p>
            <p>Nikkah · 6:30 PM</p>
            <p>Dinner · 8:00 PM</p>
          </div>
          <div className="venue-block">
            <small>{t.venue}</small>
            <p>{t.address}</p>
          </div>
          <div className="action-row">
            <a href="https://maps.google.com/?q=Gulberg+III+Lahore+Pakistan" target="_blank" rel="noreferrer">⌖ {t.directions}</a>
            <a href={calendarHref} target="_blank" rel="noreferrer">＋ {t.calendar}</a>
          </div>
        </div>
      </section>

      <section className="timeline-section section-pad">
        <div className="reveal section-heading light"><span className="eyebrow">{t.program}</span><h2>One beautiful evening</h2></div>
        <div className="timeline">
          {[["06:00", "PM", "Guests arrive", "Rose sherbet & warm welcomes"], ["06:30", "PM", "Nikkah ceremony", "The sacred ijab-o-qubool"], ["07:15", "PM", "Duas & portraits", "Blessings with our families"], ["08:00", "PM", "Dinner", "A Lahori feast under the lights"]].map((item, index) => (
            <article className="reveal timeline-item" key={item[2]} style={{ transitionDelay: `${index * 90}ms` }}>
              <div className="time"><strong>{item[0]}</strong><span>{item[1]}</span></div><i />
              <div><h3>{item[2]}</h3><p>{item[3]}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="attire-section section-pad">
        <div className="reveal section-heading"><span className="eyebrow">{t.attire}</span><h2>Blush &amp; ivory</h2></div>
        <div className="attire-grid">
          <article className="reveal attire-card bride-card"><div className="fabric" /><span>01</span><h3>{t.bride}</h3><p>{t.brideLook}</p></article>
          <article className="reveal attire-card groom-card"><div className="fabric" /><span>02</span><h3>{t.groom}</h3><p>{t.groomLook}</p></article>
        </div>
        <p className="reveal dress-note">Festive Pakistani formal · We would love to see you in muted jewel tones, warm neutrals, and soft pastels.</p>
      </section>

      <section className="gallery-section section-pad">
        <div className="reveal section-heading light"><span className="eyebrow">A glimpse of Lahore</span><h2>Where our forever begins</h2></div>
        <div className="gallery-grid" aria-label="Lahore inspired wedding moodboard">
          <div className="reveal gallery-image image-one"><span>Mogra at dusk</span></div>
          <div className="reveal gallery-image image-two"><span>Old Lahore glow</span></div>
          <div className="reveal gallery-image image-three"><span>Blush &amp; brass</span></div>
        </div>
      </section>

      <section className="rsvp-section section-pad" id="rsvp">
        <div className="reveal rsvp-card">
          <span className="ornament">❦</span><p className="eyebrow">Répondez s’il vous plaît</p><h2>{t.rsvp}</h2><p>{t.rsvpText}</p>
          {rsvpSent ? (
            <div className="success-message"><strong>Shukriya!</strong><span>Your response has been saved for this demo.</span></div>
          ) : (
            <form onSubmit={submitRsvp}>
              <label>Your name<input required name="name" placeholder="Full name" /></label>
              <label>Will you attend?<select required name="attendance" defaultValue=""><option value="" disabled>Choose one</option><option>Joyfully accepts</option><option>Regretfully declines</option></select></label>
              <label>Number of guests<select name="guests" defaultValue="1"><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
              <label>A note for the couple<textarea name="message" placeholder="Leave your dua or message…" rows={3} /></label>
              <button type="submit">Send RSVP <span>→</span></button>
            </form>
          )}
          <button className="whatsapp-button" onClick={shareWhatsApp}>◉ {t.share}</button>
        </div>
      </section>

      <footer>
        <div className="footer-monogram">A <span>♥</span> K</div>
        <p>With love, Ammar &amp; Khaula</p><small>4 September 2026 · Lahore</small>
      </footer>
    </main>
  );
}
