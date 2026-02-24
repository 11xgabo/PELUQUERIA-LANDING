import styles from "./Testimonials.module.css";

export default function Testimonials({ testimonials }) {
  return (
    <section className={styles.section}>
      <h2>Clientes Felices</h2>

      <div className={styles.grid}>
        {testimonials.map((t, index) => (
          <div key={index} className={styles.card}>
            <img src={t.image} alt={t.name} />
            <p>"{t.text}"</p>
            <strong>{t.name}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}