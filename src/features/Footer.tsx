import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <p className={styles.attribution}>
      Data provided by{" "}
      <a
        href="https://www.coingecko.com"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.link}
      >
        CoinGecko
      </a>
    </p>
  </footer>
);

export default Footer;
