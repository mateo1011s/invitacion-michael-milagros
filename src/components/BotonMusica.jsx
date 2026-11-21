import { useRef, useState } from "react";
import { CONFIG } from "../config.js";

export default function BotonMusica() {
  const audioRef = useRef(null);
  const [sonando, setSonando] = useState(false);

  // Los navegadores solo dejan reproducir audio tras un clic del usuario.
  async function alternar() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setSonando(true);
      } catch {
        setSonando(false);
      }
    } else {
      audio.pause();
      setSonando(false);
    }
  }

  return (
    <>
      <audio ref={audioRef} src={CONFIG.audio} loop preload="auto" />
      <button
        type="button"
        className={"musica" + (sonando ? " musica--activa" : "")}
        onClick={alternar}
        aria-pressed={sonando}
        aria-label={sonando ? "Pausar la música" : "Reproducir la música"}
      >
        <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true" className="musica__notas">
          <path d="M18 10v20.2a5 5 0 1 0 3 4.6V16l12-3v14.2a5 5 0 1 0 3 4.6V8z" />
          <path d="M40 6.5c-1.2-1.6-3.6-1-3.9 1-.3-2-2.7-2.6-3.9-1-1.3 1.8.1 4 3.9 6.5 3.8-2.5 5.2-4.7 3.9-6.5z" />
        </svg>
      </button>
    </>
  );
}
