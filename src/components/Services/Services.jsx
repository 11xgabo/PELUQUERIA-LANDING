import styles from "./Services.module.css";

const Services = ({ services }) => {
  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>
        <h2 className={styles.servicesTitle}>Nuestros Servicios</h2>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div className={styles.serviceCard} key={index}>
              <div className={styles.serviceImageWrapper}>
                <img
                  src={service.image}
                  alt={service.title}
                  className={styles.serviceImage}
                />
              </div>

              <div className={styles.serviceContent}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;