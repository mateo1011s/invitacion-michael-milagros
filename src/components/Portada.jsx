import { useState } from "react";
import { CONFIG } from "../config.js";
import { useMaquinaEscribir } from "../hooks/useMaquinaEscribir.js";
import BotonMusica from "./BotonMusica.jsx";

export default function Portada() {
  const [sinFoto, setSinFoto] = useState(false);
  const { escrito, terminado } = useMaquinaEscribir(CONFIG.textoEnlace);

  return (
    <header className="portada">
      {!sinFoto && (
        <img
          className="portada__foto"
          src={CONFIG.foto}
          alt={CONFIG.altFoto}
          onError={() => setSinFoto(true)}
        />
      )}
      <div className="portada__velo" />

      <div className="portada__centro">
        <a
          className="enlace"
          href={CONFIG.enlaceYoutube}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={CONFIG.textoEnlace + ": escuchar la canción original en YouTube"}
        >
          {/* El texto completo reserva el espacio; el escrito se dibuja encima */}
          <span className="enlace__reserva" aria-hidden="true">{CONFIG.textoEnlace}</span>
          <span className="enlace__escrito" aria-hidden="true">
            {escrito}
            <i className={"cursor" + (terminado ? " cursor--fin" : "")} />
          </span>
        </a>

        <svg className="chevron" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path d="M5 6l7 7 7-7M5 12l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="ola">
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
          <path className="ola__banda" d="M0,60 C220,130 460,10 720,50 C980,90 1220,140 1440,40 L1440,220 L0,220 Z" />
          <path className="ola__papel" d="M0,170 C260,120 520,200 780,160 C1040,120 1260,190 1440,150 L1440,220 L0,220 Z" />
        </svg>
        <BotonMusica />
      </div>
    </header>
  );
}
