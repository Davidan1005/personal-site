import styles from "./Projects.module.css";

const projects = [
  {
    title: "Three-Link Inverse Kinematics Visualisation",
    description:
      "An interactive visualisation demonstrating how a three-link robotic arm computes joint angles to reach a target end-effector position.",
  },
  {
    title: "Power System Calculator",
    description:
      "A lightweight tool for quickly calculating core electrical power system values, including real, reactive, and apparent power and power factor.",
  },
];

export default function Projects() {
  return (
    <section className={styles.container} id="projects">
      <h2 className={styles.heading}>Projects</h2>

      <div className={styles.list}>
        {projects.map((project) => (
          <article key={project.title} className={styles.card}>
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.description}>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}