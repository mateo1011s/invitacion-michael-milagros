import { useEffect, useState } from "react";

// Escribe el texto letra por letra, lo deja visible un momento y lo vuelve a escribir.
export function useMaquinaEscribir(
  texto,
  { velocidad = 150, retraso = 600, pausa = 2500 } = {}
) {
  const [cantidad, setCantidad] = useState(0);

  useEffect(() => {
    const completo = cantidad >= texto.length;
    const espera = completo ? pausa : cantidad === 0 ? retraso : velocidad;
    const id = setTimeout(() => setCantidad(completo ? 0 : cantidad + 1), espera);
    return () => clearTimeout(id);
  }, [cantidad, texto, velocidad, retraso, pausa]);

  return {
    escrito: texto.slice(0, cantidad),
    terminado: cantidad >= texto.length,
  };
}