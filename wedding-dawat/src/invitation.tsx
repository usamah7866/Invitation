"use client";

import { Fragment, useEffect, useState } from "react";
import MarchIntro from "./march-intro";
import { bismillah, duration } from "./march-motion";
import { invitedEvents } from "./march-events";


export type InvitationKind = "barat" | "walima" | "both";

const t = {
  welcome: "We would be honoured to have you join us.",
  scroll: "Scroll to explore",
};

const groomFamily = { child: "Ammar, son of", father: "Mr. Faheem Ud Din", mother: "Mrs. Mahrukh Faheem" };
const brideFamily = { child: "Khaula, daughter of", father: "Mr. Muhammad Habib", mother: "Mrs. Farkhanda Habib" };

function useCountdown(date: string) {
  const calculate = () => Math.max(0, new Date(`${date}T00:00:00+05:00`).getTime() - Date.now());
  const [distance, setDistance] = useState(0);
  useEffect(() => {
    setDistance(calculate());
    const timer = window.setInterval(() => setDistance(calculate()), 1000);
    return () => window.clearInterval(timer);
  }, [date]);
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance / 3600000) % 24),
    minutes: Math.floor((distance / 60000) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

export default function Home({ invitation }: { invitation: InvitationKind }) {
  const events = invitedEvents(invitation);
  const families = invitation === "both" ? [brideFamily, groomFamily] : [groomFamily, brideFamily];
  const titles = events.map(({ title }) => title);
  const eventTitle = titles.join(" and ");
  const [opened, setOpened] = useState(false);
  const [introPlaying, setIntroPlaying] = useState(false);
  const countdown = useCountdown(events[0].date);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.14 },
    );
    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [opened]);


  useEffect(() => {
    if (!introPlaying) return;
    const timer = window.setTimeout(() => setIntroPlaying(false), duration);
    return () => window.clearTimeout(timer);
  }, [introPlaying]);

  const openInvitation = () => {
    setOpened(true);
    setIntroPlaying(true);
  };

  return (

    <main data-opened={opened} data-intro={introPlaying}>
      {!opened && (
        <section className="march-cover" aria-label={`Ammar and Khaula’s ${eventTitle} invitation`}>
          <MarchIntro playing={false} />
          <button type="button" className="march-open" onClick={openInvitation}>Open invitation</button>
        </section>
      )}
      {introPlaying && (
        <section className="march-opening" aria-label="Opening animation" style={{ animationDuration: `${duration}ms` }}>
          <span className="sr-only" lang="ar" dir="rtl">{bismillah}</span>
          <MarchIntro playing={true} />
          <button type="button" className="march-open march-skip" onClick={() => setIntroPlaying(false)}>Skip intro</button>
        </section>
      )}
      <section className="hero" aria-label="Ammar and Khaula’s wedding invitation" aria-hidden={!opened || introPlaying}>
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">{invitation === "both" ? "Wedding invitation" : `${eventTitle} invitation`}</p>
          <h1><span>Ammar Khan</span><em>&amp;</em><span>Khaula Habib</span></h1>
          <p className="hero-sub">{t.welcome}</p>
          <div className="hero-date">
            {events.map(({ title, date, day }) => (
              <time key={date} dateTime={date}>
                {invitation === "both" && <span>{title} · </span>}{day} March 2027
              </time>
            ))}
          </div>
        </div>
        <div className="scroll-cue"><span />{t.scroll}</div>
      </section>

      <section className="chapter-section chapter-welcome">
        <div className="reveal chapter-card">
          <p className="eyebrow">A new chapter</p>
          <h2>{invitation === "both" ? <>Two celebrations.<br />One beginning.</> : "Celebrate with us"}</h2>
          <p>We look forward to celebrating our {eventTitle} with you.</p>
          <span className="chapter-flourish">❦</span>
        </div>
      </section>

      <section className="countdown-section section-pad">
        <div className="reveal section-heading">
          <span className="eyebrow">Until our {events[0].title}</span>
          <h2>Counting every heartbeat</h2>
        </div>
        <div className="reveal countdown" aria-label={`Countdown to the ${events[0].title}`}>
          {Object.entries(countdown).map(([label, value]) => (
            <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section className="event-section section-pad">
        <div className="reveal event-card">
          <span className="arch-icon">⌒</span>
          <p className="eyebrow">{eventTitle}</p>
          <h2>{invitation === "both" ? "Save both dates" : "Save the date"}</h2>
          <p className="event-intro">{invitation === "both" ? "Join us for dinner at both celebrations." : `Join us for dinner as we celebrate our ${eventTitle}.`}</p>
          <div className="parents-blessing">
            <p>With the loving blessings of our parents</p>

            <div>
              {families.map(({ child, father, mother }, index) => (
                <Fragment key={child}>
                  {index > 0 && <i aria-hidden="true" />}
                  <span><small>{child}</small><strong>{father}</strong><b>&amp;</b><strong>{mother}</strong></span>
                </Fragment>
              ))}
            </div>
          </div>

          <div className="march-event-grid" data-single={events.length === 1}>
            {events.map(({ title, date, weekday, day, host, venue, address, mapUrl }) => (
              <article key={date}>
                <h3>{title}</h3>
                <p className="march-event-host">{host}</p>
                <div className="march-event-date"><time dateTime={date}>{weekday}, {day} March 2027</time><span>Dinner</span></div>
                <h4>{venue}</h4>
                <address>{address}</address>
                <a className="march-map" href={mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`Get directions to ${venue}`}>Get directions <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dua-section section-pad">
        <div className="reveal verse-frame">
          <span className="ornament">❦</span>
          <p className="arabic" lang="ar" dir="rtl">بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</p>
          <blockquote>“May Allah bless you both, shower His blessings upon you, and unite you in goodness.”</blockquote>
          <cite>Ameen</cite>
        </div>
      </section>

      <footer>
        <div className="footer-monogram">A <span>♥</span> K</div>
        <p>With love, Ammar &amp; Khaula</p><small>{events.map(({ day }) => day).join(" & ")} March 2027</small>
      </footer>
    </main>
  );
}
