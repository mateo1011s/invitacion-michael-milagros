
function IconoVestido() {
    return (
        <svg viewBox="0 0 100 110" fill="none" aria-hidden="true">
            <path
                d="M37 8H63L68 24L61 42
           L83 92Q50 107 17 92
           L39 42L32 24Z"
                fill="currentColor"
            />
            <path
                d="M43 8Q50 23 57 8"
                fill="none"
                stroke="#F5F1ED"
                strokeWidth="4"
            />
        </svg>
    );
}

function IconoCorbatin() {
    return (
        <svg viewBox="0 0 100 110" fill="none" aria-hidden="true">
            <path
                d="M12 30L43 42V62L12 74Q5 52 12 30Z"
                fill="currentColor"
            />
            <path
                d="M88 30L57 42V62L88 74Q95 52 88 30Z"
                fill="currentColor"
            />
            <rect x="41" y="39" width="18" height="26"
                rx="5" fill="currentColor" />
            <path d="M12 30L32 48M88 30L68 48"
                stroke="#F5F1ED" strokeWidth="2" />
        </svg>
    );
}

export default function DressCode() {
    return (
        <section className="dresscode" id="dresscode">
            <h2 className="dresscode__titulo">
                Dress Code
            </h2>

            <div className="dresscode__contenedor">

                {/* TARJETA MUJERES */}
                <article className="dresscode__tarjeta">

                    <div className="dresscode__circulo">
                        <IconoVestido />
                    </div>

                    <h3 className="dresscode__subtitulo">
                        Ellas
                    </h3>

                    <p>
                        Nos encantará verlas lucir elegantes
                        para esta ocasión.
                    </p>

                    <p>
                        Sugerimos vestidos largos o de cóctel
                        (evitando los vestidos cortos).
                    </p>

                    <p className="dresscode__importante">
                        Por favor, evitar los tonos blanco,
                        rojo, rosado y salmón.
                    </p>

                </article>

                {/* TARJETA HOMBRES */}
                <article className="dresscode__tarjeta">

                    <div className="dresscode__circulo">
                        <IconoCorbatin />
                    </div>

                    <h3 className="dresscode__subtitulo">
                        Ellos
                    </h3>

                    <p>
                        Para ellos, solicitamos traje formal
                        y corbata.
                    </p>

                    <p className="dresscode__importante">
                        Agradecemos evitar el uso de trajes
                        en color blanco.
                    </p>

                </article>

            </div>
        </section>
    );
}
