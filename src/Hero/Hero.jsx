import styles from "./Hero.module.css";
import profilePic from "./profile photo.jpg";

export default function Hero() {
  return (
    <section className={styles.container}>
      <img src={profilePic} alt="David Nduka" className={styles.image} />

      <h1 className={styles.header}>
        Hello, I&apos;m <br />
        David Nduka
      </h1>

      <p className={styles.intro}>
        Software Engineer &amp; Electrical Engineering student in Nigeria |
        Robotics enthusiast
      </p>
    </section>
  );
}