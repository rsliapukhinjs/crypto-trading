import { NavLink } from "react-router";
import useAuthStore from "../stores/authStore";
import AuthModal from "./AuthModal";
import Button from "../components/Button";
import styles from "./Header.module.css";
import ConfirmModal from "./ConfirmModal";
import { useState } from "react";

const Header = () => {
  const { isLoggedIn, user, logout } = useAuthStore();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    logout();
  };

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
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowLogoutConfirm(true)}
            >
              Logout
            </Button>
          </>
        ) : (
          <AuthModal />
        )}
      </div>

      <ConfirmModal
        open={showLogoutConfirm}
        onOpenChange={setShowLogoutConfirm}
        title="Confirm Logout"
        message="Are you sure you want to log out?"
        confirmText="Logout"
        cancelText="Cancel"
        onConfirm={handleLogout}
        variant="warning"
      />
    </header>
  );
};

export default Header;
