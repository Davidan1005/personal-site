import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.header}>About</h2>

      <div className={styles.content}>
        <p className={styles.body}>
          I’m an Electrical Engineering student and developer passionate about
          exploring new technologies and bridging hardware with software. From
          web apps to power systems and robotics, I love building projects that
          challenge me.
        </p>
        <p className={styles.body}>
          I currently serve as Co-Lead of the GDG CU chapter, helping fellow
          students learn, collaborate, and build together.{" "}
          <span className={styles.tagline}>
            Always learning, always experimenting.
          </span>
        </p>
      </div>
    </section>
  );
}