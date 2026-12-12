import Image from "next/image";
import styles from "./featured-work.module.css";

const projects = [
  {
    id: "windham-3d",
    number: "01",
    category: "Interactive map / Catskills, New York",
    title: "Windham 3D",
    headline: "A town you can step into.",
    description:
      "An interactive map of Windham that puts local history back where it happened. Start with the whole valley, then follow the Batavia Kill through the old resort grounds of the Million Dollar Mile.",
    image: "/featured/windham-3d.webp",
    alt: "Windham Mountain, the Batavia Kill, and the valley rendered in the Windham 3D map",
    credit: "Windham 3D map view · OpenStreetMap contributors · Esri · Mapzen",
    link: "https://windham3d.com/",
    action: "Explore Windham 3D",
  },
  {
    id: "albergo-allegria",
    number: "02",
    category: "Digital twin / Windham, New York",
    title: "Albergo Allegria",
    headline: "Two houses, one inn.",
    description:
      "Walk the grounds of a Catskills inn that grew out of the Osborn House resort. Gaussian splats let you move through the setting, while original 360° views and a recorded guide bring you close to details like the keyhole window.",
    image: "/featured/albergo-allegria.webp",
    alt: "The historic Albergo Allegria inn in Windham, from the original digital twin photography",
    credit: "Albergo Allegria · Original digital twin capture",
    link: "https://albergo-allegria-digital-twin.netlify.app/?stop=welcome",
    action: "Enter the Albergo digital twin",
  },
];

export default function FeaturedWork() {
  return projects.map((project) => (
    <section
      className={styles.hero}
      key={project.id}
      id={project.id}
      aria-labelledby={project.id + "-title"}
      data-project={project.id}
    >
      <Image
        className={styles.background}
        src={project.image}
        alt={project.alt}
        fill
        sizes="100vw"
        quality={88}
        loading="lazy"
        unoptimized
      />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}><span>{project.number}</span>{project.category}</p>
          <h2 id={project.id + "-title"}>{project.title}</h2>
          <p className={styles.headline}>{project.headline}</p>
          <p className={styles.description}>{project.description}</p>
          <a className={styles.primaryLink} href={project.link} target="_blank" rel="noopener noreferrer">
            {project.action} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className={styles.credit}>{project.credit}</p>
      </div>
    </section>
  ));
}
