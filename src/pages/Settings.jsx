import styles from "../styles/Settings.module.css";
import QR from "../assets/telegram-qr-placeholder.jpeg";
import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { getUserCode } from "../api/apiGetUserCode";
const Settings = () => {
  const [code, setCode] = useState();
  const { user } = useAuth();
  useEffect(() => {
    if (!user) return;

    const fetchCode = async () => {
      const telegram_code = await getUserCode(user.id);
      setCode(telegram_code);
    };

    fetchCode();
}, [user]);
  

  return (
    <div className={styles.root}>
      <main className={styles.main}>
        <div className={styles.card}>
          <h2>Notificaciones de Telegram</h2>

          <p className={styles.description}>
            Vincula tu cuenta de Telegram para recibir notificaciones automáticas del sistema.
          </p>

          <div className={styles.steps}>
            <div className={styles.step}>
              <span>1</span>
              <p>Escanea el código QR con la aplicación de Telegram en tu teléfono.</p>
            </div>

            <div className={styles.qrContainer}>
              <img
                src={QR}
                alt="Telegram QR"
                className={styles.qr}
              />
            </div>

            <div className={styles.step}>
              <span>2</span>
              <p>
                 Se abrirá nuestro bot de Telegram. Envía este codigó único<strong> {code} (No lo compartas)</strong>  para completar la vinculación.
              </p>
            </div>

            <div className={styles.step}>
              <span>3</span>
              <p>
                 Una vez vinculada tu cuenta, comenzarás a recibir notificaciones importantes sobre tus dispositivos directamente en Telegram.
              </p>
            </div>
          </div>

          
        </div>
      </main>
    </div>
  );
};

export default Settings;