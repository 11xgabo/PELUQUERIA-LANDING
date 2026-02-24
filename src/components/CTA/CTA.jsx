import styles from "./CTA.module.css";

export default function CTA({ whatsapp }) {
  return (
    <section className={styles.cta}>
      <h2>¿Lista para tu cambio de look?</h2>

      <a
        href={`https://wa.me/${whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.button}
      >
        Agendar Ahora
      </a>
    </section>
  );
}