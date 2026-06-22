import { useState } from "react";
import styles from "../styles/LoginPage.module.css";
import Logo from "../assets/Logo_SmartPetHome.png";
import { useNavigate } from "react-router-dom";
import { createUser } from "../utils/createUsers";

const LogoPlaceholder = () => (
  <div className={styles.logoBox}>
    <img src={Logo} alt="Smart Pet Home" className={styles.logo} />
  </div>
);

export default function RegisterPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    try {
      setLoading(true);

      await createUser({
        username,
        email,
        password,
      });

      setSuccess("Usuario creado correctamente");

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (err) {
      setError(err.message);
      alert("aca")
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.root}>
      <div className={styles.blobTop} />
      <div className={styles.blobBottom} />

      <div className={styles.card}>
        <LogoPlaceholder />

        <form className={styles.form} onSubmit={handleSubmit}>

          {error && (
            <div className={styles.errorBanner}>
               {error}
            </div>
          )}

          {success && (
            <div className={styles.successBanner}>
               {success}
            </div>
          )}

          <div className={styles.field}>
            <label className={styles.label}>
              Usuario
            </label>

            <div className={styles.inputWrap}>
              <span className={styles.inputIcon}></span>

              <input
                type="text"
                className={styles.input}
                placeholder="Tu usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>
              Correo
            </label>

            <div className={styles.inputWrap}>
              <span className={styles.inputIcon}></span>

              <input
                type="email"
                className={styles.input}
                placeholder="Tu correo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>
              Contraseña
            </label>

            <div className={styles.inputWrap}>
              <span className={styles.inputIcon}></span>

              <input
                type="password"
                className={styles.input}
                placeholder="Tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>
              Confirmar contraseña
            </label>

            <div className={styles.inputWrap}>
              <span className={styles.inputIcon}></span>

              <input
                type="password"
                className={styles.input}
                placeholder="Repite tu contraseña"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className={styles.btn}
            disabled={
              loading ||
              !username ||
              !email ||
              !password ||
              !confirmPassword
            }
          >
            {loading ? (
              <span className={styles.spinner} />
            ) : (
              "Crear cuenta"
            )}
          </button>

          <p
            className={styles.hint}
            onClick={() => navigate("/")}
            style={{ cursor: "pointer" }}
          >
            ¿Ya tienes cuenta? Inicia sesión
          </p>

        </form>
      </div>

      <div className={styles.paws}>
        {["🐾", "🐾", "🐾", "🐾", "🐾"].map((p, i) => (
          <span
            key={i}
            className={styles.paw}
            style={{ animationDelay: `${i * 0.4}s` }}
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}