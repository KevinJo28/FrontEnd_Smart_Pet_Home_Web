import { useState } from "react";
import styles from "../styles/Feeder.module.css";

export default function FeederPage() {
  const [cantidadComida, setCantidadComida] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");

  const alimentarAhora = () => {
    alert("Alimentando mascota...");
  };

  const guardarCantidad = () => {
    if (!cantidadComida || cantidadComida <= 0) {
      alert("Ingrese una cantidad válida");
      return;
    }

    alert(`Cantidad configurada: ${cantidadComida} g`);
  };

  const guardarHorario = () => {
    if (!fecha || !hora) {
      alert("Debe seleccionar fecha y hora");
      return;
    }

    alert(`Horario guardado: ${fecha} a las ${hora}`);
  };

  return (
    <div className={styles.feederContainer}>
      <p className={styles.breadcrumb}>Dispositivos → Alimentador</p>
      <h1>Alimentador Inteligente</h1>

      <section className={styles.card}>
        <h2>Alimentación Manual</h2>
        <p>Presiona el botón para alimentar a tu mascota en este momento.</p>

        <button className={styles.mainButton} onClick={alimentarAhora}>
          Alimentar Ahora
        </button>
      </section>

      <section className={styles.card}>
        <h2>Cantidad de Comida</h2>
        <p>Ingrese la cantidad de comida que desea darle a la mascota.</p>

        <div className={styles.formGroup}>
          <label>Peso de comida a servir en gramos</label>
          <input
            type="number"
            min="1"
            placeholder="Ej: 80"
            value={cantidadComida}
            onChange={(e) => setCantidadComida(e.target.value)}
          />
        </div>

        <button className={styles.secondaryButton} onClick={guardarCantidad}>
          Guardar Cantidad
        </button>
      </section>

      <section className={styles.card}>
        <h2>Horario de Alimentación</h2>

        <div className={styles.scheduleGrid}>
          <div className={styles.formGroup}>
            <label>Fecha</label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Hora</label>
            <input
              type="time"
              value={hora}
              onChange={(e) => setHora(e.target.value)}
            />
          </div>
        </div>

        <button className={styles.mainButton} onClick={guardarHorario}>
          Guardar Horario
        </button>
      </section>
    </div>
  );
}