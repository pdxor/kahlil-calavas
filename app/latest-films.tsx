"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./featured-work.module.css";

type Clip = { id: string; title: string; label: string; description: string; short?: true; slug?: string };

const films: Clip[] = [
  {
    id: "RN6gFap6oZw",
    slug: "osborn-swimming-hole",
    title: "Back at the Batavia Kill | Osborn Swimming Hole",
    label: "Field film / Windham · 2:30",
    description: "Back at the creek with an old postcard and a new 3D scan, looking for traces of the Osborn swimming hole.",
    short: true,
  },
  {
    id: "lST7eJMKRVM",
    slug: "lighthouse-moment",
    title: "Lighthouse Moment | Athens Victorian Stroll",
    label: "Field film / Hudson River · 1:44",
    description: "A moment across the Hudson, then music, period dress, and a horse-drawn carriage at the Athens Victorian Stroll.",
    short: true,
  },
  {
    id: "Kr4incQkIZU",
    title: "Windham 3D Takes Shape",
    label: "Field film / The Million Dollar Mile",
    description: "From drone capture to a walkable map of the old resort corridor.",
  },
  {
    id: "VxfN7EBCXVk",
    title: "The Book Behind Windham 3D",
    label: "Short / Windham",
    description: "A local history book helps guide what goes on the map.",
    short: true,
  },
  {
    id: "0QkrRo9ewLc",
    title: "Finding the Osborn Swimming Hole",
    label: "Short / Windham",
    description: "Down to the Batavia Kill to look for a place people remember.",
    short: true,
  },
  {
    id: "S_kI6-d0cIw",
    title: "Five Years of MIT Reality Hack",
    label: "Micro-documentary / Future Lens",
    description: "A look at the people, projects, and collaborations that made five years of the hack memorable.",
  },
  {
    id: "dYXM7kjqo0I",
    title: "From Scanning Windham to Building in AR",
    label: "Future Lens / Vlog 3",
    description: "What worked, what needed another scan, and how the capture became a place to build in AR.",
  },
  {
    id: "exqQo9UeAhU",
    title: "History Comes Alive in AR",
    label: "Future Lens / Vlog 2",
    description: "A field test in Windham of what happens when a story appears where it took place.",
  },
  {
    id: "SsHqd3D_9Hg",
    title: "Albergo Allegria: From 360° Scan to Digital Twin",
    label: "Project film / Albergo Allegria",
    description: "A look at the capture process behind the inn’s digital twin.",
  },
];

const realityShorts = [
  ["rCWtvoE_F4A", "From Watching to Participating"],
  ["i_qnqAbTo8I", "A 3D Inventory You Carry Between Worlds"],
  ["JbTYrJpp2H4", "People From Everywhere, One Room"],
  ["kPIXvLmQKxU", "What Is AI For?"],
  ["XVQ1sOivKtQ", "What If the Audience Became the Artwork?"],
  ["m0JmdxuWPx4", "Not Competing, Just Working Together"],
  ["C8kqqxcVhIo", "A 3D-Printed Tree That Blooms"],
  ["AUvh7XnXZB8", "This Is What Collaboration Looks Like"],
  ["H7Fd6CecRZU", "The Project You Didn’t Know You’d Build"],
  ["DUZWEW9FvMU", "Do It One More Time"],
] as const;

function watchUrl(clip: Clip) {
  return clip.short ? "https://www.youtube.com/shorts/" + clip.id : "https://youtu.be/" + clip.id;
}

export default function LatestFilms() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<Clip | null>(null);

  function open(clip: Clip, button: HTMLButtonElement) {
    opener.current = button;
    setActive(clip);
    dialog.current?.showModal();
  }

  function close() {
    setActive(null);
    opener.current?.focus();
  }

  return (
    <section id="latest-films" className={"section wrap " + styles.films} aria-labelledby="latest-films-title">
      <div className={styles.filmHeading}>
        <div>
          <p className="eyebrow">Future Lens / Recent releases</p>
          <h2 id="latest-films-title">Latest videos.</h2>
        </div>
        <p className="section-intro">Field notes from Windham, experiments in AR, and stories from the people building alongside me.</p>
      </div>
      <div className={styles.filmGrid}>
        {films.map((clip, i) => (
          <article id={clip.slug} className={styles.filmCard} key={clip.id} data-featured={i === 0 || undefined}>
            <button type="button" className={styles.playCover} onClick={(event) => open(clip, event.currentTarget)} aria-label={"Play " + clip.title}>
              <Image src={"/featured/film-" + (clip.slug ?? clip.id) + ".webp"} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 31vw" loading="lazy" unoptimized />
              <span className={styles.play} aria-hidden="true">▶</span>
            </button>
            <div className={styles.filmCopy}>
              <p className={styles.filmLabel}>{clip.label}</p>
              <h3>{clip.title}</h3>
              <p>{clip.description}</p>
              <a href={watchUrl(clip)} target="_blank" rel="noopener noreferrer" aria-label={"Watch " + clip.title + " on YouTube"}>
                YouTube <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      <details className={styles.shortSeries}>
        <summary>MIT Reality Hack short series <span>10 films</span></summary>
        <ul>
          {realityShorts.map(([id, name]) => (
            <li key={id}><a href={"https://www.youtube.com/shorts/" + id} target="_blank" rel="noopener noreferrer">{name} <span aria-hidden="true">↗</span></a></li>
          ))}
        </ul>
      </details>
      <a className="text-link" href="https://www.youtube.com/@Futurelens-xr" target="_blank" rel="noopener noreferrer">More videos from Future Lens <span aria-hidden="true">↗</span></a>
      <dialog className={styles.playerDialog} ref={dialog} onClose={close} aria-labelledby="latest-player-title">
        <header className={styles.playerTop}>
          <h3 id="latest-player-title">{active?.title ?? "Video player"}</h3>
          <form method="dialog"><button type="submit" aria-label="Close video">Close</button></form>
        </header>
        {active && <>
          <iframe
            className={styles.player}
            data-short={active.short || undefined}
            src={"https://www.youtube-nocookie.com/embed/" + active.id + "?autoplay=1&playsinline=1"}
            title={active.title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <a className="text-link" href={watchUrl(active)} target="_blank" rel="noopener noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a>
        </>}
      </dialog>
    </section>
  );
}
