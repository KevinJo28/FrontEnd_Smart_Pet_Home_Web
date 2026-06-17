import { useEffect, useState } from "react";
import styles from "../styles/Ambiental.module.css";
import mqtt from "mqtt";
import { getTemperature } from "../utils/getTemperature";

export default function MonitoreoAmbiental() {
  const [temperature, setTemperature] = useState(0);
  const IP = import.meta.env.VITE_IP;

  const getTemperatureStatus = () => {
    if (temperature <= 25) {
      return {
        text: "Temperatura Normal",
        color: "#22c55e",
      };
    }

    if (temperature < 30) {
      return {
        text: "Temperatura Moderada",
        color: "#eab308",
      };
    }

    return {
      text: "Temperatura Alta",
      color: "#ef4444",
    };
  };

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const data = await getTemperature();
        console.log(data)

        if (!data) return;

        setTemperature(data.temperature_level || 0);
      } catch {
        console.log("No existe configuración todavía");
      }
    };

    loadConfig();

    const client = mqtt.connect(`ws://${IP}:9001`);

    client.on("connect", () => {
      console.log("MQTT conectado");
      client.subscribe("pet/temperature/event");
    });

    client.on("message", (topic, message) => {
      const data = JSON.parse(message.toString());

      setTemperature(data.temperature);
    });

    return () => {
      client.end();
    };
  }, []);

  const status = getTemperatureStatus();

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div>
          <p className={styles.breadcrumb}>
            Dispositivos → Monitoreo Ambiental
          </p>

          <h1 className={styles.title}>
            Monitoreo Ambiental
          </h1>
        </div>
      </header>

      <div className={styles.card}>
        <h2>Temperatura del entorno</h2>

        <div className={styles.tempContainer}>
          <div
            className={styles.tempBox}
            style={{ backgroundColor: status.color }}
          >
            {temperature} °C
          </div>

          <p>{status.text}</p>
        </div>
      </div>
    </div>
  );
}