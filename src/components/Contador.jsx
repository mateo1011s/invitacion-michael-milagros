
import { useEffect, useState } from "react";

const FECHA_BODA = new Date("2027-01-09T11:30:00-05:00");

function calcularTiempo() {
    const diferencia = Math.max(
        0,
        FECHA_BODA.getTime() - Date.now()
    );

    const segundosTotales = Math.floor(diferencia / 1000);

    return {
        dias: Math.floor(segundosTotales / 86400),
        horas: Math.floor((segundosTotales % 86400) / 3600),
        minutos: Math.floor((segundosTotales % 3600) / 60),
        segundos: segundosTotales % 60,
        terminado: diferencia === 0,
    };
}

export default function Contador() {
    const [tiempo, setTiempo] = useState(calcularTiempo);

    useEffect(() => {
        const intervalo = setInterval(() => {
            setTiempo(calcularTiempo());
        }, 1000);

        return () => clearInterval(intervalo);
    }, []);

    const unidades = [
        { valor: tiempo.dias, nombre: "DÍAS" },
        { valor: tiempo.horas, nombre: "HORAS" },
        { valor: tiempo.minutos, nombre: "MINUTOS" },
        { valor: tiempo.segundos, nombre: "SEGUNDOS" },
    ];

    return (
        <section className="contador" id="contador">
            <h2 className="contador__titulo">
                El gran día empieza en
            </h2>

            {tiempo.terminado ? (
                <p className="contador__mensaje">
                    ¡Llegó nuestro gran día!
                </p>
            ) : (
                <div className="contador__unidades">
                    {unidades.map((unidad, indice) => (
                        <div className="contador__unidad" key={unidad.nombre}>
                            <span className="contador__numero">
                                {String(unidad.valor).padStart(2, "0")}
                            </span>
                            <span className="contador__etiqueta">
                                {unidad.nombre}
                            </span>

                            {indice < 3 && (
                                <span className="contador__separador">:</span>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
