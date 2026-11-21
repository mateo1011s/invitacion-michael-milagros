
import { CONFIG } from "../config.js";

export default function Confirmacion() {
    const enlace = CONFIG.confirmacion?.formulario;
    const contactos = CONFIG.confirmacion?.contactos ?? [];

    return (
        <section className="confirmacion" id="confirmacion">
            <div className="confirmacion__contenido">

                <p className="confirmacion__advertencia">
                    ¡Advertencia! Dos historias, muchas aventuras y un amor
                    que decidió celebrar por todo lo alto. Esta boda promete
                    emociones, risas, baile y recuerdos inolvidables.
                    ¡No nos hacemos responsables de tanta felicidad!
                </p>

                <h2 className="confirmacion__titulo">
                    Confirmar Asistencia
                </h2>

                <p className="confirmacion__texto">
                    Tu presencia es muy importante para nosotros.
                    Por favor, confirma tu asistencia a través del
                    siguiente enlace hasta el
                    <strong> 10 de diciembre como fecha máxima.</strong>
                </p>

                {enlace ? (
                    <a
                        className="confirmacion__boton"
                        href={enlace}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Confirmar asistencia
                    </a>
                ) : (
                    <p className="confirmacion__pendiente">
                        El formulario de confirmación estará disponible próximamente.
                    </p>
                )}

                <p className="confirmacion__texto confirmacion__contacto">
                    Si tienes alguna duda o necesitas información adicional,
                    estaremos felices de ayudarte en los siguientes
                    números de contacto:
                </p>

                {contactos.length > 0 && (
                    <div className="confirmacion__telefonos">
                        {contactos.map((contacto) => (
                            <a
                                key={contacto.numero}
                                href={`tel:${contacto.numero.replace(/[^\d+]/g, "")}`}
                            >
                                {contacto.nombre}: {contacto.numero}
                            </a>
                        ))}
                    </div>
                )}

                <h2 className="confirmacion__despedida">
                    Te esperamos
                </h2>
            </div>
        </section>
    );
}
