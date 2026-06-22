import { useEffect, useState, useRef  } from "react";
import styles from "../styles/Feeder.module.css";
import { sendCommand } from "../api/apiRewards";
import mqtt from "mqtt";
import { getFeederConfig } from "../utils/getFeederConfig";
import { CreateConfigFeeder } from "../utils/createFeederConfig";

export default function FeederPage() {
  const [cantidadComida, setCantidadComida] = useState("");
  const [open_time, setOpen_time] = useState();
  const [weight, setweight] = useState(0);
  const IP = import.meta.env.VITE_IP;
  const clientRef = useRef(null);
  const [modoDispensado, setModoDispensado] = useState("full");

  useEffect(() => {
      const loadConfig = async () => {
        try {
          const data = await getFeederConfig();
  
          if (!data) return;
  
          setOpen_time(data.open_time || "");
  
        } catch {
          console.log("No existe configuración todavía");
        }
      };
  
      loadConfig();
    }, []);
  
  const alimentarAhora = async () => {
      await sendCommand(
        "Feeder",
         modoDispensado === "full" ? "dispense_Food" : "dispense_Refill",
      );
     
  };

    useEffect(() => {

    clientRef.current = mqtt.connect(
      `ws://${IP}:9001`
    );

    clientRef.current.on(
      "connect",
      () => {
        console.log("MQTT conectado");

        clientRef.current.subscribe(
          "pet/weight/event"
        );
      }
    );

    clientRef.current.on(
      "message",
      (topic, message) => {

        const data = JSON.parse(
          message.toString()
        );

        setweight(data.weight);
      }
    );

    return () => {
      clientRef.current?.end();
    };

  }, []);

    const guardarCantidad = () => {

    if (!cantidadComida || cantidadComida <= 0) {
      alert("Ingrese una cantidad válida");
      return;
    }

    clientRef.current.publish(
      "pet/Feeder/command",
      JSON.stringify({
        action: "set_weight",
        weight: Number(cantidadComida)
      })
    );

    alert(
      `Cantidad configurada: ${cantidadComida} g`
    );
  };

  const guardarHorario = async () => {
    if (!open_time) {
      alert("Debe seleccionar hora");
      return;
    }
    let topic = modoDispensado === "full" ? "open" : "open_Refill"

    await CreateConfigFeeder({
        open_time,
        topic
        
      });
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

        <div className={styles.switchGroup}>
          <span className={modoDispensado === "full" ? styles.activeLabel : styles.inactiveLabel}>
            Dispensar todo
          </span>

          <label className={styles.switch}>
            <input
              type="checkbox"
              checked={modoDispensado === "refill"}
              onChange={(e) => setModoDispensado(e.target.checked ? "refill" : "full")}
            />
            <span className={styles.slider}></span>
          </label>

          <span className={modoDispensado === "refill" ? styles.activeLabel : styles.inactiveLabel}>
            Rellenar
          </span>
        </div>

        <div className={styles.weightCard}>
          <h2>Peso en el plato</h2>

          <div className={styles.weightContainer}>
            <div
              className={styles.weightBox}
              style={{ backgroundColor: status.color }}
            >
              {weight} g
            </div>

            <p className={styles.weightStatus}>{status.text}</p>
          </div>
        </div>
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
            <label>Hora</label>
            <input
              type="time"
              value={open_time}
              onChange={(e) => setOpen_time(e.target.value)}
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