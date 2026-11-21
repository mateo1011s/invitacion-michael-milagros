
import { useEffect, useRef, useState } from "react";

export default function MapaIlustrado() {
    const referencia = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observador = new IntersectionObserver(
            ([entrada]) => {
                if (entrada.isIntersecting) {
                    setVisible(true);
                    observador.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        const elemento = referencia.current;

        if (elemento) observador.observe(elemento);

        return () => observador.disconnect();
    }, []);

    return (
        <section
            ref={referencia}
            className={`mapa-ilustrado ${visible ? "mapa-ilustrado--visible" : ""}`}
        >
            <img
                src="/images/imagen.jpg"
                alt="Ilustración de Ecuador, Cayambe y Riobamba"
                loading="lazy"
            />
        </section>
    );
}
