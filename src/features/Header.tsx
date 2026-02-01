import { NavLink } from "react-router";
import useAuthStore from "../stores/authStore";
import Button from "../components/Button";
import styles from "./Header.module.css";
import { useState } from "react";

const Header = () => {
  const { isLoggedIn, user, logout } = useAuthStore();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  console.log(isAuthModalOpen);

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.active : ""}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/trade"
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.active : ""}`
          }
        >
          Trade
        </NavLink>
      </nav>

      <div className={styles.userSection}>
        {isLoggedIn ? (
          <>
            <span className={styles.userEmail}>{user?.email}</span>
            <Button variant="ghost" size="sm" onClick={logout}>
              Logout
            </Button>
          </>
        ) : (
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAuthModalOpen(true)}
          >
            Login
          </Button>
        )}
      </div>

      {/* Auth Modal - we'll create this in Phase 4 */}
    </header>
  );
};

export default Header;
