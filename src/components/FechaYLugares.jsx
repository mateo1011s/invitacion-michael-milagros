
import { CONFIG } from "../config.js";

function IconoLugar({ tipo }) {
    if (tipo === "ceremonia") {
        return (
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor"
                strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M32 8v10M27 13h10M20 56V29L32 18l12 11v27" />
                <path d="M15 56h34M25 56V42h14v14M28 33h8M32 29v8" />
                <path d="M20 38h-7v18M44 38h7v18" />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor"
            strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 10l10 28a8 8 0 0 1-16 0L18 10z" />
            <path d="M46 10L36 38a8 8 0 0 0 16 0L46 10z" />
            <path d="M20 46v10M44 46v10M12 56h16M36 56h16" />
            <path d="M15 29h10M39 29h10" />
        </svg>
    );
}

function TarjetaLugar({ lugar, tipo }) {
    return (
        <div className="lugar">
            <div className="lugar__flores" aria-hidden="true" />

            <div className="lugar__tarjeta">
                <div className="lugar__icono">
                    <IconoLugar tipo={tipo} />
                </div>

                <h3 className="lugar__titulo">{lugar.titulo}</h3>
                <p className="lugar__nombre">{lugar.nombre}</p>
                <p className="lugar__direccion">{lugar.direccion}</p>

                <a
                    className="lugar__mapa"
                    href={lugar.mapa}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2a8 8 0 0 0-8 8c0 5.3 8 12 8 12s8-6.7 8-12a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
                    </svg>
                    Ver mapa
                </a>
            </div>
        </div>
    );
}

export default function FechaYLugares() {
    const { fechaBoda, lugares, fotoTransicion } = CONFIG;

    return (
        <>
            <section className="fecha-lugares" id="fecha-lugares">
                <div className="fecha">
                    <h2 className="fecha__titulo">GUARDA LA FECHA</h2>

                    <p className="fecha__mes">{fechaBoda.mes}</p>

                    <div className="fecha__ornamento" aria-hidden="true">
                        <span>❧</span>
                    </div>

                    <div className="fecha__datos">
                        <span>{fechaBoda.diaSemana}</span>
                        <strong>{fechaBoda.dia}</strong>
                        <span>{fechaBoda.anio}</span>
                    </div>

                    <div className="fecha__ornamento fecha__ornamento--inferior"
                        aria-hidden="true">
                        <span>❧</span>
                    </div>
                    <p className="fecha__ciudad">
                        Riobamba - Chimborazo
                    </p>
                </div>

                <div className="lugares">
                    <TarjetaLugar lugar={lugares.ceremonia} tipo="ceremonia" />
                    <TarjetaLugar lugar={lugares.recepcion} tipo="recepcion" />
                </div>
            </section>


        </>
    );
}
