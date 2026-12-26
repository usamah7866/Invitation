import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { invitedEvents } from "./march-events.js";

type InvitationKind = "barat" | "walima" | "both";
type WeddingEvent = ReturnType<typeof invitedEvents>[number];

const bismillah = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
const musicLimitMs = 60_000;
const brideFamily = { child: "Khaula, daughter of", parents: <>Mr. Muhammad Habib<br />&amp; Mrs. Farkhanda Habib</> };
const groomFamily = { child: "Ammar, son of", parents: <>Mr. Faheem Ud Din<br />&amp; Mrs. Mahrukh Faheem</> };

function ease(value: number) {
  const progress = Math.max(0, Math.min(1, value));
  return progress * progress * (3 - 2 * progress);
}

function reveal(seconds: number, start: number, length = 0.9): CSSProperties {
  const progress = ease((seconds - start) / length);
  return {
    opacity: progress,
    transform: `translateY(${(1 - progress) * 9}px)`,
    visibility: progress > 0 ? "visible" : "hidden",
  };
}

function EventDetails({ event }: { event: WeddingEvent }) {
  return (
    <article className="event-details" aria-label={`${event.title} details`}>
      <h2>{event.title}</h2>
      <p className="event-date"><time dateTime={event.date}>{event.weekday}, {event.day} March 2027</time><span> · Dinner</span></p>
      <p className="event-venue">{event.venue}</p>
      <address>{event.address}</address>
      <a href={event.mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`Get directions to ${event.venue}`}>
        Get directions <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

export default function Invitation({ invitation }: { invitation: InvitationKind }) {
  const events = invitedEvents(invitation);
  const both = invitation === "both";
  const duration = both ? 25.5 : 18;
  const label = both ? "Barat & Walima" : events[0].title;
  const families = invitation === "walima" ? [groomFamily, brideFamily] : [brideFamily, groomFamily];
  const [seconds, setSeconds] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [musicActive, setMusicActive] = useState(false);
  const [selected, setSelected] = useState(0);
  const playhead = useRef(0);
  const controls = useRef<HTMLButtonElement>(null);
  const music = useRef<HTMLAudioElement>(null);
  const musicTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (musicTimer.current !== null) window.clearTimeout(musicTimer.current);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let lastUpdate = -1;
    const start = performance.now() - playhead.current * 1000;
    const tick = (now: number) => {
      const current = Math.min(duration, (now - start) / 1000);
      if (current - lastUpdate >= 1 / 36 || current === duration) {
        playhead.current = current;
        lastUpdate = current;
        setSeconds(current);
      }
      if (current < duration) frame = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, playing]);

  function showDetails() {
    setPlaying(false);
    playhead.current = duration;
    setSeconds(duration);
    setSelected(0);
  }

  function stopMusic() {
    if (musicTimer.current !== null) window.clearTimeout(musicTimer.current);
    musicTimer.current = null;
    music.current?.pause();
    setMusicActive(false);
  }

  function resumeMusic() {
    const timer = musicTimer.current;
    if (timer === null) return;
    void music.current?.play().catch((error: DOMException) => {
      if (timer === musicTimer.current && error.name !== "AbortError") stopMusic();
    });
  }

  function startMusic() {
    const audio = music.current;
    if (!audio) return;
    if (musicTimer.current !== null) window.clearTimeout(musicTimer.current);
    audio.currentTime = 0;
    musicTimer.current = window.setTimeout(stopMusic, musicLimitMs);
    setMusicActive(true);
    resumeMusic();
  }

  function togglePlayback() {
    if (playing) music.current?.pause();
    else resumeMusic();
    setPlaying(!playing);
  }

  function playFromStart() {
    startMusic();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showDetails();
      return;
    }
    playhead.current = 0;
    setSeconds(0);
    setSelected(0);
    setPlaying(true);
    requestAnimationFrame(() => controls.current?.focus({ preventScroll: true }));
  }

  const time = seconds ?? 0;
  const finished = time >= duration;
  const curtain = ease((time - 0.22) / 3);
  const curtainStyle = { "--curtain-open": curtain } as CSSProperties;
  const activeEvent = finished ? selected : both && time >= 17.6 ? 1 : 0;
  const eventRevealTime = activeEvent === 1 ? 17.6 : 11.6;
  const namesOpacity = seconds === null ? 0 : ease((time - 2.2) / 0.9) * (1 - ease((time - 4.1) / 0.9));

  return (
    <main className="invitation-player" aria-label={`${label} invitation for Ammar and Khaula`}>
      <audio ref={music} src="/assets/invitation-music.mp3" preload="metadata" onEnded={stopMusic} />
      <div className="invitation-screen" style={curtainStyle}>
        {musicActive && (
          <button
            className="stop-music"
            type="button"
            onClick={() => { stopMusic(); controls.current?.focus({ preventScroll: true }); }}
          >
            Stop music
          </button>
        )}
        <div className="palace" aria-hidden="true" />
        <div className="opening-names" aria-hidden="true" style={{ opacity: namesOpacity }}>Ammar <span>&amp;</span> Khaula</div>
        {seconds !== null && (
          <>
            <header className="invitation-title">
              <p className="bismillah" lang="ar" dir="rtl" style={reveal(time, 4.3)}>{bismillah}</p>
              <p className="invitation-preamble" style={reveal(time, 5.35)}>Together with our families, we invite you to celebrate</p>
              <p className="event-label" style={reveal(time, 6.15)}>{label}</p>
              <h1>
                <span style={reveal(time, 7.0)}>Ammar Khan</span>
                <span className="ampersand" style={reveal(time, 7.55)}>&amp;</span>
                <span style={reveal(time, 8.1)}>Khaula Habib</span>
              </h1>
              <div className="families" style={reveal(time, 9.3)}>
                {families.map(({ child, parents }) => <p key={child}><small>{child}</small>{parents}</p>)}
              </div>
            </header>
            {(finished || time >= eventRevealTime) && (
              <section className="event-stage" style={finished ? undefined : reveal(time, eventRevealTime)} aria-label="Event details">
                {both && finished && (
                  <div className="event-selector" aria-label="Choose event details">
                    {events.map((event, index) => (
                      <button key={event.date} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
                        {event.title}<span>{event.day} March</span>
                      </button>
                    ))}
                  </div>
                )}
                <EventDetails key={events[activeEvent].date} event={events[activeEvent]} />
              </section>
            )}
          </>
        )}
        {curtain < 1 && (
          <div className="curtain-aperture" aria-hidden="true">
            <div className="curtain curtain-left" />
            <div className="curtain curtain-right" />
          </div>
        )}
        {seconds === null && (
          <div className="player-cover">
            <p className="cover-names">Ammar <span>&amp;</span> Khaula</p>
            <button className="invitation-seal" type="button" aria-label="Open invitation" onClick={playFromStart}>
              <span className="seal-mark" aria-hidden="true">✦</span>
              <span className="seal-label">Open</span>
            </button>
          </div>
        )}
      </div>
      <nav className="playback-controls" aria-label="Invitation playback">
        {seconds !== null && (
          <>
            <button ref={controls} type="button" onClick={finished ? playFromStart : togglePlayback}>
              {finished ? "Replay invitation" : playing ? "Pause" : "Resume"}
            </button>
            {!finished && <button type="button" onClick={showDetails}>Show details</button>}
          </>
        )}
      </nav>
    </main>
  );
}
