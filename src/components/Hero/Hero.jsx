import styles from "./Hero.module.css";

export default function Hero({ data }) {
  return (
    <section
      className={styles.hero}
      style={{ backgroundImage: `url(${data.heroImage})` }}
    >
      <div className={styles.overlay}>
        <h1>{data.businessName}</h1>
        <p>
          Cortes modernos y coloración profesional en {data.city}
        </p>

        <a
          href={`https://wa.me/${data.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.button}
        >
          Reservar por WhatsApp
        </a>
      </div>
    </section>
  );
}