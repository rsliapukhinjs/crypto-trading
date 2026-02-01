import { useState } from "react";
import useAuthStore from "../stores/authStore";
import Dialog from "../components/Dialog";
import Input from "../components/Input";
import Button from "../components/Button";
import { validateEmail } from "../utils/validators";
import styles from "./AuthModal.module.css";

const AuthModal = () => {
  const { login } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!validateEmail(email)) {
      setError("Please enter a valid email");
      return;
    }

    if (password.length === 0) {
      setError("Please enter a password");
      return;
    }

    // Demo validation
    if (email === "demo@crypto.app" && password === "demo123") {
      login(email, password);
      setIsOpen(false);
      setEmail("");
      setPassword("");
    } else {
      setError("Invalid credentials. Use demo@crypto.app / demo123");
    }
  };

  return (
    <>
      <Button variant="primary" size="sm" onClick={() => setIsOpen(true)}>
        Login
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen} title="Login">
        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="demo@crypto.app"
          />

          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="demo123"
          />

          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.demoHint}>
            <p>Demo credentials:</p>
            <p>
              Email: <strong>demo@crypto.app</strong>
            </p>
            <p>
              Password: <strong>demo123</strong>
            </p>
          </div>

          <Button type="submit" className={styles.submitButton}>
            Login
          </Button>
        </form>
      </Dialog>
    </>
  );
};

export default AuthModal;
