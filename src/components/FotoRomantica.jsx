
export default function FotoRomantica() {
    return (
        <section className="foto-romantica">
            <img
                src="/images/imagen3.jpg"
                alt="La pareja caminando junta hacia las montañas"
                loading="lazy"
            />

            <svg
                className="foto-romantica__onda"
                viewBox="0 0 1440 160"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path
                    d="M0 0H1440V50C1150 155 870 25 620 65C330 105 180 20 0 80Z"
                    fill="#fbf9f5"
                />
            </svg>
        </section>
    );
}
