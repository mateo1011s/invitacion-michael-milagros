import { CONFIG } from "../config.js";

export default function Presentacion() {
    return (
        <main className="papel" id="invitacion">
            <h1 className="novios">{CONFIG.novios}</h1>
            {CONFIG.presentacion.map((parrafo) => (
                <p className="presentacion" key={parrafo}>{parrafo}</p>
            ))}
        </main>
    );
}