import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import styles from "./RootLayout.module.css";

const RootLayout = () => {
  return (
    <div className={styles.root}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default RootLayout;
