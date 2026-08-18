"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

const EVENT_DATE = new Date("2026-09-04T16:00:00+05:00");

const copy = {
  en: {
    open: "Tap to open",
    invitation: "We, Ammar Khan and Khaula Habib,",
    nikkah: "joyfully invite you to celebrate our Nikkah",
    scroll: "Scroll to begin",
    blessing: "And He placed between you affection and mercy",
    blessingRef: "Surah Ar-Rum · 30:21",
    event: "The Nikkah",
    eventText: "We would be honoured to have you witness our sacred promise and celebrate this beautiful beginning with us.",
    date: "Friday · 4 September 2026",
    venue: "DESOM Club · Crystal Hall",
    address: "Enter from Gate 1 · Lahore, Pakistan",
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
    open: "کھولنے کے لیے چھوئیں",
    invitation: "اپنے اہلِ خانہ کے ہمراہ",
    nikkah: "آپ کو اپنی تقریبِ نکاح میں مدعو کرتے ہیں",
    scroll: "آغاز کے لیے نیچے جائیں",
    blessing: "اور اس نے تمہارے درمیان محبت اور رحمت رکھ دی",
    blessingRef: "سورۃ الروم · ۳۰:۲۱",
    event: "تقریبِ نکاح",
    eventText: "ایک مقدس عہد، اپنوں کی گواہی اور لاہور کی گرمجوشی کے ساتھ۔",
    date: "جمعہ · ۴ ستمبر ۲۰۲۶",
    venue: "ڈیسم کلب · کرسٹل ہال",
    address: "گیٹ نمبر ۱ سے داخل ہوں · لاہور",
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

function ScratchHeart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const strokes = useRef(0);
  const drawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = box.width * ratio;
    canvas.height = box.height * ratio;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.scale(ratio, ratio);
    const gradient = context.createRadialGradient(box.width * .38, box.height * .24, 8, box.width * .54, box.height * .56, box.width * .76);
    gradient.addColorStop(0, "#fff7dc");
    gradient.addColorStop(.32, "#ead09a");
    gradient.addColorStop(.7, "#cfa867");
    gradient.addColorStop(1, "#a97943");
    context.fillStyle = gradient;
    context.fillRect(0, 0, box.width, box.height);

    context.fillStyle = "rgba(255,255,242,.38)";
    for (let i = 0; i < 155; i += 1) {
      const x = (i * 83 + 19) % box.width;
      const y = (i * 53 + 11) % box.height;
      context.beginPath();
      context.arc(x, y, i % 7 === 0 ? 1.15 : .52, 0, Math.PI * 2);
      context.fill();
    }
    context.strokeStyle = "rgba(116,76,44,.34)";
    context.fillStyle = "rgba(255,246,214,.48)";
    context.lineWidth = 1;
    [-1, 1].forEach((side) => {
      context.beginPath();
      context.arc(box.width / 2, box.height * .52, box.width * .25, side < 0 ? 1.9 : -.75, side < 0 ? 4.35 : .95);
      context.stroke();
      for (let i = 0; i < 7; i += 1) {
        const angle = (side < 0 ? 2.05 : -.62) + i * .3;
        const x = box.width / 2 + Math.cos(angle) * box.width * .25;
        const y = box.height * .52 + Math.sin(angle) * box.width * .25;
        context.save();
        context.translate(x, y);
        context.rotate(angle + (side < 0 ? -.55 : .55));
        context.beginPath();
        context.ellipse(0, 0, 4, 10, 0, 0, Math.PI * 2);
        context.fill();
        context.stroke();
        context.restore();
      }
    });
    context.fillStyle = "#765339";
    context.font = "italic 18px Georgia";
    context.textAlign = "center";
    context.fillText("Gently scratch", box.width / 2, box.height / 2 - 6);
    context.font = "600 9px Arial";
    context.fillText("TO REVEAL OUR DATE", box.width / 2, box.height / 2 + 15);
  }, []);

  const scratch = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || revealed) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const rect = canvas.getBoundingClientRect();
    context.save();
    context.globalCompositeOperation = "destination-out";
    context.beginPath();
    context.arc(event.clientX - rect.left, event.clientY - rect.top, 25, 0, Math.PI * 2);
    context.fill();
    context.restore();
    strokes.current += 1;
    if (strokes.current > 28) setRevealed(true);
  };

  return (
    <div className={`scratch-experience ${revealed ? "date-revealed" : ""}`}>
      <div className="scratch-card">
        <div className="scratch-heart">
          <div className="heart-date"><small>Our Nikkah</small><strong>04</strong><span>September</span><em>2026</em></div>
          <canvas
            ref={canvasRef}
            aria-label="Scratch to reveal the Nikkah date"
            onPointerDown={(event) => { drawing.current = true; event.currentTarget.setPointerCapture(event.pointerId); scratch(event); }}
            onPointerMove={scratch}
            onPointerUp={() => { drawing.current = false; }}
            onPointerCancel={() => { drawing.current = false; }}
          />
        </div>
        <p className="scratch-hint"><span />{revealed ? "Save the date" : "Gently scratch the heart"}<span /></p>
      </div>
    </div>
  );
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [introPlaying, setIntroPlaying] = useState(false);
  const [language, setLanguage] = useState<"en" | "ur">("en");
  const [musicOn, setMusicOn] = useState(false);
  const [rsvpSent, setRsvpSent] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const melodyTimerRef = useRef<number | null>(null);
  const countdown = useCountdown();
  const t = copy[language];

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = 0.28;
  }, []);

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
      dates: "20260904T110000Z/20260904T153000Z",
      details: "Join Ammar Khan and Khaula Habib as they celebrate their Nikkah.",
      location: "DESOM Club, Crystal Hall, enter from Gate 1, Lahore, Pakistan",
    });
    return `https://calendar.google.com/calendar/render?${params}`;
  }, []);

  const startMelody = async () => {
    const AudioContextClass = window.AudioContext;
    const context = audioContextRef.current ?? new AudioContextClass();
    audioContextRef.current = context;
    await context.resume();
    if (melodyTimerRef.current !== null) return;

    const harmonies = [[261.63, 329.63, 392], [220, 277.18, 329.63], [246.94, 311.13, 369.99], [196, 261.63, 329.63]];
    const melody = [523.25, 587.33, 659.25, 587.33, 493.88, 523.25, 440, 493.88, 523.25, 659.25, 587.33, 523.25, 493.88, 440, 392, 440];
    let harmony = 0;
    let note = 0;
    const playHarmony = () => {
      const now = context.currentTime;
      harmonies[harmony % harmonies.length].forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = index === 1 ? "triangle" : "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(.0001, now);
        gain.gain.exponentialRampToValueAtTime(index === 0 ? .052 : .032, now + 1.1);
        gain.gain.setValueAtTime(index === 0 ? .052 : .032, now + 4.9);
        gain.gain.exponentialRampToValueAtTime(.0001, now + 6.2);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(now + index * .08);
        oscillator.stop(now + 6.3);
      });
      harmony += 1;
    };
    const playNote = () => {
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const shimmer = context.createOscillator();
      const gain = context.createGain();
      const shimmerGain = context.createGain();
      oscillator.type = "sine";
      shimmer.type = "triangle";
      oscillator.frequency.value = melody[note % melody.length];
      shimmer.frequency.value = melody[note % melody.length] * 2;
      gain.gain.setValueAtTime(.0001, now);
      gain.gain.exponentialRampToValueAtTime(.065, now + .08);
      gain.gain.exponentialRampToValueAtTime(.0001, now + 1.55);
      shimmerGain.gain.setValueAtTime(.0001, now);
      shimmerGain.gain.exponentialRampToValueAtTime(.012, now + .05);
      shimmerGain.gain.exponentialRampToValueAtTime(.0001, now + .8);
      oscillator.connect(gain).connect(context.destination);
      shimmer.connect(shimmerGain).connect(context.destination);
      oscillator.start(now);
      shimmer.start(now);
      oscillator.stop(now + 1.6);
      shimmer.stop(now + .85);
      note += 1;
      if (note % 4 === 0) playHarmony();
    };
    playHarmony();
    playNote();
    melodyTimerRef.current = window.setInterval(playNote, 1150);
  };

  const stopMelody = async () => {
    if (melodyTimerRef.current !== null) window.clearInterval(melodyTimerRef.current);
    melodyTimerRef.current = null;
    await audioContextRef.current?.suspend();
  };

  const toggleMusic = async () => {
    if (musicOn) {
      audioRef.current?.pause();
      await stopMelody();
      setMusicOn(false);
    } else {
      await startMelody();
      setMusicOn(true);
    }
  };

  const openInvitation = async () => {
    setOpened(true);
    setIntroPlaying(true);
    window.setTimeout(() => setIntroPlaying(false), 9000);
    document.body.classList.add("invitation-open");
    try {
      await startMelody();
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
      <audio ref={audioRef} loop preload="auto" playsInline>
        <source src="/nikkah-ambient.m4a" type="audio/mp4" />
      </audio>

      {introPlaying && (
        <div className="cinematic-intro" aria-label="A cinematic welcome to the Nikkah invitation">
          <div className="cinematic-shot cinematic-lahore"><div><small>Old Lahore</small><p>Where a new chapter begins</p></div></div>
          <div className="cinematic-shot cinematic-details"><div><small>Blush &amp; ivory</small><p>Two hearts. One sacred promise.</p></div></div>
          <div className="cinematic-shot cinematic-finale"><div><small>4 September 2026</small><p>Ammar Khan <em>&amp;</em> Khaula Habib</p></div></div>
        </div>
      )}

      <div className={`invitation-gate ${opened ? "is-open" : ""}`} aria-hidden={opened}>
        <div className="gate-panel gate-left" />
        <div className="gate-panel gate-right" />
        <div className="gate-content">
          <div className="gate-inscription" aria-label="Bismillah ir-Rahman ir-Raheem. Fi dunya wal akhirah. In this world and in the Hereafter.">
            <p className="gate-bismillah" lang="ar" dir="rtl">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
            <span className="gate-ornament" aria-hidden="true" />
            <p className="gate-arabic" lang="ar" dir="rtl">فِي الدُّنْيَا وَالْآخِرَةِ</p>
            <p className="gate-translation">In this world and in the Hereafter</p>
          </div>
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
          <h1><span>Ammar Khan<small>Energy Professional</small></span><em>&amp;</em><span>Khaula Habib<small>Doctor of Dietetics &amp; Nutrition</small></span></h1>
          <p className="hero-sub">{t.nikkah}</p>
          <div className="hero-date">Nikkah · Lahore</div>
        </div>
        <div className="scroll-cue"><span />{t.scroll}</div>
      </section>

      <section className="chapter-section chapter-welcome">
        <div className="reveal chapter-card">
          <span className="chapter-number">01</span>
          <p className="eyebrow">A new chapter</p>
          <h2>New home.<br />New beginnings.</h2>
          <p>One beautiful invitation to witness a promise made with faith, family, and love.</p>
          <span className="chapter-flourish">❦</span>
        </div>
      </section>

      <section className="verse section-pad">
        <div className="reveal verse-frame">
          <span className="ornament">❦</span>
          <p className="arabic">وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p>
          <blockquote>“{t.blessing}.”</blockquote>
          <cite>{t.blessingRef}</cite>
        </div>
      </section>

      <section className="scratch-section section-pad">
        <div className="reveal section-heading">
          <h2>Scratch to reveal the date</h2>
        </div>
        <div className="reveal"><ScratchHeart /></div>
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

      <section className="scenic-chapter">
        <div className="scenic-arch reveal">
          <p className="eyebrow">Two hearts · One promise</p>
          <h2>Our forever<br />begins with<br /><em>Qubool Hai</em></h2>
          <div className="scenic-divider" />
          <p>In the city of gardens, under the prayers of those we love.</p>
        </div>
      </section>

      <section className="event-section section-pad">
        <div className="reveal event-card">
          <span className="arch-icon">⌒</span>
          <p className="eyebrow">The sacred celebration</p>
          <h2>{t.event}</h2>
          <p className="event-intro">{t.eventText}</p>
          <div className="parents-blessing">
            <p>With the loving blessings of our parents</p>
            <div><span><small>Ammar, son of</small><strong>Mr. Muhammad Faheem</strong></span><i /><span><small>Khaula, daughter of</small><strong>Mr. Muhammad Habib</strong></span></div>
          </div>
          <p className="family-line">Mr. Muhammad Habib, father of the bride, together with the families, requests the honour of your presence.</p>
          <div className="event-details">
            <p>{t.date}</p>
            <p>Nikkah · 6:30 PM</p>
            <p>Dinner · 8:00 PM</p>
          </div>
          <div className="agenda-summary">
            <p>Guest Arrival <strong>3:30 PM</strong></p><p>Nikkah <strong>4:00 PM</strong></p><p>Mulaqat &amp; Mubarakbad <strong>5:00 PM</strong></p><p>Dinner <strong>7:00 PM</strong></p><p>Khuda Hafiz <strong>8:30 PM</strong></p>
          </div>
          <div className="venue-block">
            <div className="venue-photo" role="img" aria-label="Entrance of DESOM Club Lahore" />
            <small>{t.venue}</small>
            <p>{t.address}</p>
          </div>
          <div className="action-row">
            <a href="https://maps.app.goo.gl/uTwPg4WyR5AWB7UGA?g_st=ic" target="_blank" rel="noreferrer">⌖ {t.directions}</a>
            <a href={calendarHref} target="_blank" rel="noreferrer">＋ {t.calendar}</a>
          </div>
        </div>
      </section>

      <section className="dua-section section-pad">
        <div className="reveal verse-frame">
          <span className="ornament">❦</span>
          <p className="arabic">بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</p>
          <blockquote>“May Allah bless you both, shower His blessings upon you, and unite you in goodness.”</blockquote>
          <cite>Ameen</cite>
        </div>
      </section>

      <section className="timeline-section section-pad">
        <div className="reveal section-heading light"><span className="eyebrow">{t.program}</span><h2>One beautiful evening</h2></div>
        <div className="timeline">
          {[["03:30", "PM", "Guest Arrival", "Welcome drinks & warm greetings"], ["04:00", "PM", "Nikkah Ceremony", "Ijab-o-Qubool and duas"], ["05:00", "PM", "Mulaqat & Mubarakbad", "Family gathering, congratulations & meet-and-greet"], ["07:00", "PM", "Buffet Dinner", "Dawat Section, DESOM Club"], ["08:30", "PM", "Khuda Hafiz", "The evening gently concludes"]].map((item, index) => (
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

      <section className="closing-chapter">
        <div className="reveal closing-inner">
          <span className="ornament">❦</span>
          <p className="eyebrow">Counting down to forever</p>
          <h2>Ammar <em>&amp;</em> Khaula</h2>
          <p>4 September 2026 · Crystal Hall · DESOM Club</p>
          <a href="https://maps.app.goo.gl/uTwPg4WyR5AWB7UGA?g_st=ic" target="_blank" rel="noreferrer">Open venue directions</a>
        </div>
      </section>

      <footer>
        <div className="footer-monogram">A <span>♥</span> K</div>
        <p>With love, Ammar &amp; Khaula</p><small>4 September 2026 · Lahore</small>
      </footer>
    </main>
  );
}
