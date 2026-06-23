import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from '../styles/Forgot.module.css'
import Logo from "../assets/Logo_SmartPetHome.png"

export default function Forgot() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ text: '', type: '' })
  const navigate = useNavigate()

  const handleSend = async () => {
    setMessage({ text: '', type: '' })

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage({ text: 'Ingresa un correo válido.', type: 'error' })
      return
    }

    setLoading(true)

    try {
      await fetch(
        `http://127.0.0.1:8000/forgot-password?email=${email}`,
        {
            method: "POST"
        }
        )
      setMessage({ text: 'Revisa tu telegram.', type: 'success' })
    } catch {
      setMessage({ text: 'Ocurrió un error, intenta de nuevo.', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.circleTopLeft} />
      <div className={styles.circleBottomRight} />

      <div className={styles.card}>
        <img src={Logo} alt="Smart Pet Home" className={styles.logo} />

        <p className={styles.subtitle}>
          Ingresa tu correo y te enviaremos un mensaje con tu nueva password.
        </p>

        <label className={styles.label}>CORREO</label>
        <div className={styles.inputWrapper}>
          <span className={styles.inputIcon}></span>
          <input
            type="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            className={styles.input}
          />
        </div>

        {message.text && (
          <p className={message.type === 'error' ? styles.textError : styles.textSuccess}>
            {message.text}
          </p>
        )}

        <button onClick={handleSend} disabled={loading} className={styles.btnSend}>
          {loading ? 'Enviando...' : 'Enviar enlace'}
        </button>

        <button onClick={() => navigate('/')} className={styles.backLink}>
          Volver al inicio de sesión
        </button>
      </div>

      <div className={styles.paws}>🐾 🐾 🐾</div>
    </div>
  )
}