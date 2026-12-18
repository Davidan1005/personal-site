import styles from "./Exploring.module.css";

const topics = [
  {
    title: "Computer Vision",
    description:
      "Exploring image processing, object detection, and visual perception for robotics and real-world applications.",
  },
  {
    title: "Competitive Programming",
    description:
      "Sharpening problem-solving speed, algorithms, and data structures through regular coding challenges.",
  },
  {
    title: "Product Design",
    description:
      "Studying user-centered interfaces and visual systems to make technical software clean and intuitive.",
  },
];

export default function Exploring() {
  return (
    <section className={styles.container} id="exploring">
      <h2 className={styles.heading}>Exploring Now</h2>

      <div className={styles.list}>
        {topics.map((topic) => (
          <article key={topic.title} className={styles.card}>
            <h3 className={styles.title}>{topic.title}</h3>
            <p className={styles.description}>{topic.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}