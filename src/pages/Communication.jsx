import { useRef, useState } from "react";
import styles from "../styles/Communication.module.css";
import mqtt from "mqtt";

export default function Communication() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      const mediaRecorder = new MediaRecorder(stream);

      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: "audio/webm",
        });

        setAudioBlob(blob);
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();

      setIsRecording(true);
    } catch (error) {
      console.error("Error al acceder al micrófono:", error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };
 const IP = import.meta.env.VITE_IP;
const sendAudio = () => {
  if (!audioBlob) return;

  const client = mqtt.connect(`ws://${IP}:9001`);

  client.on("connect", () => {
    const reader = new FileReader();

    reader.onloadend = () => {
      const base64 = reader.result.split(",")[1];

      client.publish(
        "smartpet/audio",
        JSON.stringify({
          filename: "audio.webm",
          audio: base64,
        }),
        { qos: 1 },
        (err) => {
          if (!err) {
            console.log("Audio enviado");
          }

          client.end();
        }
      );
    };

    reader.readAsDataURL(audioBlob);
  });
};

  return (
    <div className={styles.container}>
      <h2>Grabadora de Voz</h2>

      <div className={styles.buttons}>
        <button
          onClick={startRecording}
          disabled={isRecording}
          className={styles.startButton}
        >
          Iniciar
        </button>

        <button
          onClick={stopRecording}
          disabled={!isRecording}
          className={styles.stopButton}
        >
          Detener
        </button>

        <button
          onClick={sendAudio}
          disabled={!audioBlob}
          className={styles.sendButton}
        >
          Enviar
        </button>
      </div>

      {audioBlob && (
        <audio
          controls
          src={URL.createObjectURL(audioBlob)}
          className={styles.audio}
        />
      )}
    </div>
  );
}