
const eventos = [
    { hora: "10:30", nombre: "Ingreso de invitados a la Catedral", icono: "invitados" },
    { hora: "11:00", nombre: "Ceremonia Religiosa", icono: "ceremonia" },
    { hora: "13:00", nombre: "Recepción Casa Maya", icono: "recepcion" },
    { hora: "13:30", nombre: "Vals", icono: "vals" },
    { hora: "14:00", nombre: "Comida", icono: "comida" },
    { hora: "15:00", nombre: "Baile", icono: "baile" },
    { hora: "22:00", nombre: "Fin", icono: "fin" },
];

const dibujos = {
    invitados: (
        <>
            <circle cx="24" cy="18" r="6" />
            <circle cx="44" cy="20" r="5" />
            <path d="M12 49v-9c0-9 24-9 24 0v9M38 35c9-3 17 1 17 8v6" />
        </>
    ),
    ceremonia: (
        <>
            <path d="M12 55V27L32 10l20 17v28M8 55h48" />
            <path d="M25 55V39h14v16M32 10V3M27 7h10" />
            <path d="M17 29h30M29 28v7h6v-7" />
        </>
    ),
    recepcion: (
        <>
            <path d="M15 9l10 28a7 7 0 0 1-14 0L15 9z" />
            <path d="M49 9L39 37a7 7 0 0 0 14 0L49 9z" />
            <path d="M18 44v13M46 44v13M9 57h18M37 57h18" />
        </>
    ),
    vals: (
        <>
            <circle cx="24" cy="14" r="5" />
            <circle cx="42" cy="17" r="5" />
            <path d="M21 22l-9 13 11 5-6 16M27 22l11 12" />
            <path d="M39 24l-7 16 17 12M46 25l9 13-8 8" />
            <path d="M17 57h10M44 53h11" />
        </>
    ),
    comida: (
        <>
            <circle cx="32" cy="34" r="19" />
            <circle cx="32" cy="34" r="13" />
            <path d="M7 12v14M12 12v14M17 12v14M12 26v31" />
            <path d="M57 12c-9 6-9 19 0 23v22" />
        </>
    ),
    baile: (
        <>
            <path d="M16 10l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
            <path d="M46 27l4 8 8 3-8 3-4 8-3-8-8-3 8-3z" />
            <path d="M34 3v11M28 9h12M21 48v10M16 53h10" />
        </>
    ),
    fin: (
        <>
            <rect x="10" y="20" width="44" height="27" rx="5" />
            <path d="M16 47l-4 9M48 47l4 9M10 29h44" />
            <path d="M23 20V11h18v9M29 35h6" />
            <path d="M21 7l-4-4M43 7l4-4" />
        </>
    ),
};

function IconoEvento({ nombre }) {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {dibujos[nombre]}
        </svg>
    );
}

export default function Itinerario() {
    return (
        <section className="itinerario" id="itinerario">
            <h2 className="itinerario__titulo">Itinerario</h2>

            <div className="itinerario__lista">
                {eventos.map((evento, indice) => (
                    <div
                        className={`itinerario__evento ${indice % 2 ? "itinerario__evento--invertido" : ""
                            }`}
                        key={evento.hora}
                    >
                        <div className="itinerario__dibujo">
                            <IconoEvento nombre={evento.icono} />
                        </div>

                        <div className="itinerario__corazon">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 20s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.7A4.5 4.5 0 0 1 20 9c0 5.7-8 11-8 11z" />
                            </svg>
                        </div>

                        <div className="itinerario__texto">
                            <span className="itinerario__hora">
                                {evento.hora}
                            </span>
                            <span className="itinerario__nombre">
                                {evento.nombre}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
